from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.services.profile_builder import ProfileBuilder

router = APIRouter(prefix="/api/profile", tags=["profile"])


@router.get("/users/{user_id}")
def get_profile(user_id: int, db: Session = Depends(get_db)):
    """Get the psychological profile for a user."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    profile_builder = ProfileBuilder(db)
    profile_summary = profile_builder.get_profile_summary(user_id)
    
    return profile_summary


@router.get("/users/{user_id}/emotions")
def get_emotion_timeline(user_id: int, db: Session = Depends(get_db)):
    """Get emotion timeline data for visualization."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    profile_builder = ProfileBuilder(db)
    timeline = profile_builder.get_emotion_timeline(user_id)
    
    return {"timeline": timeline}


@router.get("/users/{user_id}/traits")
def get_personality_traits(user_id: int, db: Session = Depends(get_db)):
    """Get aggregated personality traits for a user."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    profile_builder = ProfileBuilder(db)
    profile = profile_builder.get_or_create_profile(user_id)
    
    # Aggregate all traits with confidence scores
    all_traits = {}
    for category, traits_data in profile.personality_traits.items():
        if isinstance(traits_data, dict) and "traits" in traits_data:
            for trait in traits_data.get("traits", []):
                if trait not in all_traits:
                    all_traits[trait] = {
                        "count": 0,
                        "categories": [],
                        "avg_confidence": 0
                    }
                all_traits[trait]["count"] += 1
                all_traits[trait]["categories"].append(category)
    
    # Calculate average confidence (simplified)
    traits_list = [
        {
            "trait": trait,
            "frequency": data["count"],
            "categories": data["categories"]
        }
        for trait, data in all_traits.items()
    ]
    
    # Sort by frequency
    traits_list.sort(key=lambda x: x["frequency"], reverse=True)
    
    return {
        "user_id": user_id,
        "traits": traits_list[:20]  # Top 20 traits
    }


@router.get("/users/{user_id}/recommendations")
def get_recommendations(user_id: int, db: Session = Depends(get_db)):
    """Get personalized recommendations based on profile."""
    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    
    profile_builder = ProfileBuilder(db)
    profile_summary = profile_builder.get_profile_summary(user_id)
    
    return {
        "user_id": user_id,
        "recommendations": profile_summary["recommendations"],
        "completion_percentage": profile_summary["completion_percentage"]
    }
