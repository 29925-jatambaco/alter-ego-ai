from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from app.models import PsychologicalProfile, FormResponse
from datetime import datetime


class ProfileBuilder:
    """Service for building and updating psychological profiles progressively."""
    
    def __init__(self, db: Session):
        self.db = db
    
    def get_or_create_profile(self, user_id: int) -> PsychologicalProfile:
        """Get existing profile or create a new one for the user."""
        profile = self.db.query(PsychologicalProfile).filter(
            PsychologicalProfile.user_id == user_id
        ).first()
        
        if not profile:
            # Create initial empty profile
            profile = PsychologicalProfile(
                user_id=user_id,
                profile_data={
                    "categories_completed": [],
                    "total_analyses": 0,
                    "created_at": datetime.utcnow().isoformat(),
                    "version": "1.0"
                },
                personality_traits={},
                emotional_patterns={},
                behavioral_insights={}
            )
            self.db.add(profile)
            self.db.commit()
            self.db.refresh(profile)
        
        return profile
    
    def update_profile_with_analysis(
        self,
        user_id: int,
        category: str,
        analysis_result: Dict[str, Any]
    ) -> PsychologicalProfile:
        """Update the psychological profile with new analysis results."""
        
        profile = self.get_or_create_profile(user_id)
        
        # Update profile data
        profile_data = profile.profile_data.copy() if profile.profile_data else {}
        
        # Add/update category completion
        categories_completed = profile_data.get("categories_completed", [])
        if category not in categories_completed:
            categories_completed.append(category)
        
        # Update metadata
        profile_data["categories_completed"] = categories_completed
        profile_data["total_analyses"] = profile_data.get("total_analyses", 0) + 1
        profile_data["last_updated"] = datetime.utcnow().isoformat()
        profile_data[f"category_{category}_analyzed_at"] = datetime.utcnow().isoformat()
        
        # Merge analysis into appropriate sections
        personality_traits = profile.personality_traits.copy() if profile.personality_traits else {}
        emotional_patterns = profile.emotional_patterns.copy() if profile.emotional_patterns else {}
        behavioral_insights = profile.behavioral_insights.copy() if profile.behavioral_insights else {}
        
        # Categorize analysis results
        if "traits" in analysis_result:
            personality_traits[category] = {
                "traits": analysis_result.get("traits", []),
                "confidence_scores": analysis_result.get("confidence_scores", {}),
                "analyzed_at": datetime.utcnow().isoformat()
            }
        
        if "dominant_emotions" in analysis_result or "emotional_stability" in analysis_result:
            emotional_patterns[category] = {
                "dominant_emotions": analysis_result.get("dominant_emotions", []),
                "emotional_stability": analysis_result.get("emotional_stability"),
                "patterns": analysis_result.get("patterns", []),
                "analyzed_at": datetime.utcnow().isoformat()
            }
        
        if "decision_style" in analysis_result or "habits_patterns" in analysis_result:
            behavioral_insights[category] = {
                "decision_style": analysis_result.get("decision_style"),
                "patterns": analysis_result.get("patterns", []),
                "recommendations": analysis_result.get("recommendations", []),
                "analyzed_at": datetime.utcnow().isoformat()
            }
        
        # Add summary to behavioral insights
        if "summary" in analysis_result:
            if "summaries" not in behavioral_insights:
                behavioral_insights["summaries"] = {}
            behavioral_insights["summaries"][category] = analysis_result["summary"]
        
        # Update profile
        profile.profile_data = profile_data
        profile.personality_traits = personality_traits
        profile.emotional_patterns = emotional_patterns
        profile.behavioral_insights = behavioral_insights
        
        self.db.commit()
        self.db.refresh(profile)
        
        return profile
    
    def get_profile_summary(self, user_id: int) -> Dict[str, Any]:
        """Get a summary of the user's psychological profile."""
        profile = self.get_or_create_profile(user_id)
        
        all_categories = [
            "personalidad", "emociones", "recuerdos", "gustos",
            "relaciones", "decisiones", "rutina", "valores"
        ]
        
        completed = profile.profile_data.get("categories_completed", [])
        completion_percentage = (len(completed) / len(all_categories)) * 100
        
        # Aggregate all traits
        all_traits = []
        for category_traits in profile.personality_traits.values():
            if isinstance(category_traits, dict) and "traits" in category_traits:
                all_traits.extend(category_traits["traits"])
        
        # Aggregate all recommendations
        all_recommendations = []
        for category_insights in profile.behavioral_insights.values():
            if isinstance(category_insights, dict) and "recommendations" in category_insights:
                all_recommendations.extend(category_insights["recommendations"])
        
        return {
            "user_id": user_id,
            "completion_percentage": round(completion_percentage, 2),
            "categories_completed": completed,
            "categories_remaining": [c for c in all_categories if c not in completed],
            "total_analyses": profile.profile_data.get("total_analyses", 0),
            "traits_identified": list(set(all_traits)),
            "recommendations": list(set(all_recommendations))[:10],  # Top 10 unique
            "profile_version": profile.profile_data.get("version", "1.0"),
            "last_updated": profile.last_updated.isoformat() if profile.last_updated else None
        }
    
    def get_emotion_timeline(self, user_id: int) -> List[Dict[str, Any]]:
        """Get emotion data over time for graphing."""
        form_responses = self.db.query(FormResponse).filter(
            FormResponse.user_id == user_id,
            FormResponse.analysis_result != None
        ).order_by(FormResponse.created_at).all()
        
        timeline = []
        for response in form_responses:
            if response.analysis_result:
                emotion_data = {
                    "date": response.created_at.isoformat(),
                    "category": response.category,
                    "emotional_stability": response.analysis_result.get("emotional_stability"),
                    "dominant_emotions": response.analysis_result.get("dominant_emotions", [])
                }
                timeline.append(emotion_data)
        
        return timeline
