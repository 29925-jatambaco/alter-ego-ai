from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, Any
from app.database import get_db
from app.models import User, FormResponse
from app.services.profile_builder import ProfileBuilder
from datetime import datetime, timedelta

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/users/{user_id}/stats")
def get_dashboard_stats(user_id: int, db: Session = Depends(get_db)):
    """Get comprehensive dashboard statistics for a user."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    # Get all form responses
    responses = db.query(FormResponse).filter(
        FormResponse.user_id == user_id
    ).all()
    
    # Calculate statistics
    total_forms = len(responses)
    analyzed_forms = sum(1 for r in responses if r.analyzed)
    
    # Forms by category
    forms_by_category: Dict[str, int] = {}
    categories_completed = []
    for response in responses:
        if response.category not in forms_by_category:
            forms_by_category[response.category] = 0
        forms_by_category[response.category] += 1
        if response.analyzed and response.category not in categories_completed:
            categories_completed.append(response.category)
    
    # All possible categories
    all_categories = [
        "personalidad", "emociones", "recuerdos", "gustos",
        "relaciones", "decisiones", "rutina", "valores"
    ]
    
    completion_percentage = (len(categories_completed) / len(all_categories)) * 100
    
    # Recent analyses
    recent_analyses = []
    analyzed_responses = [r for r in responses if r.analyzed and r.analysis_result]
    analyzed_responses.sort(key=lambda x: x.created_at, reverse=True)
    
    for response in analyzed_responses[:5]:  # Last 5 analyses
        recent_analyses.append({
            "id": response.id,
            "category": response.category,
            "summary": response.analysis_result.get("summary", "")[:100] + "..." if response.analysis_result.get("summary") else "",
            "created_at": response.created_at.isoformat(),
            "is_simulation": response.analysis_result.get("is_simulation", False)
        })
    
    # Activity over last 7 days
    activity_data = []
    today = datetime.utcnow().date()
    for i in range(6, -1, -1):
        date = today - timedelta(days=i)
        count = sum(1 for r in responses if r.created_at.date() == date)
        activity_data.append({
            "date": date.isoformat(),
            "count": count
        })
    
    # Emotion stability trend
    emotion_stability_scores = []
    for response in responses:
        if response.analysis_result and "emotional_stability" in response.analysis_result:
            emotion_stability_scores.append({
                "category": response.category,
                "score": response.analysis_result["emotional_stability"],
                "date": response.created_at.isoformat()
            })
    
    return {
        "user_id": user_id,
        "total_forms_completed": total_forms,
        "analyzed_forms": analyzed_forms,
        "categories_completed": categories_completed,
        "completion_percentage": round(completion_percentage, 2),
        "forms_by_category": forms_by_category,
        "recent_analyses": recent_analyses,
        "activity_last_7_days": activity_data,
        "emotion_stability_trend": emotion_stability_scores,
        "profile_version": "1.0"
    }


@router.get("/users/{user_id}/progress")
def get_progress_data(user_id: int, db: Session = Depends(get_db)):
    """Get progress data for visualization."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    profile_builder = ProfileBuilder(db)
    profile_summary = profile_builder.get_profile_summary(user_id)
    
    # Category progress
    all_categories = [
        {"id": "personalidad", "name": "Personalidad", "icon": "🎭"},
        {"id": "emociones", "name": "Emociones", "icon": "💫"},
        {"id": "recuerdos", "name": "Recuerdos", "icon": "💭"},
        {"id": "gustos", "name": "Gustos", "icon": "❤️"},
        {"id": "relaciones", "name": "Relaciones", "icon": "🤝"},
        {"id": "decisiones", "name": "Decisiones", "icon": "⚖️"},
        {"id": "rutina", "name": "Rutina", "icon": "📅"},
        {"id": "valores", "name": "Valores", "icon": "🌟"}
    ]
    
    completed = profile_summary["categories_completed"]
    category_progress = []
    for cat in all_categories:
        category_progress.append({
            **cat,
            "completed": cat["id"] in completed,
            "percentage": 100 if cat["id"] in completed else 0
        })
    
    return {
        "user_id": user_id,
        "overall_completion": profile_summary["completion_percentage"],
        "categories": category_progress,
        "traits_identified": len(profile_summary["traits_identified"]),
        "total_analyses": profile_summary["total_analyses"]
    }
