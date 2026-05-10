from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, FormResponse
from app.schemas import (
    UserCreate, UserResponse, FormResponseCreate, 
    FormResponseRead, AnalysisRequest, AnalysisResponse
)
from app.services.openai_service import openai_service
from app.services.profile_builder import ProfileBuilder

router = APIRouter(prefix="/api/forms", tags=["forms"])


@router.post("/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user."""
    # Check if username already exists
    existing_user = db.query(User).filter(User.username == user.username).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered"
        )
    
    # Create user
    db_user = User(username=user.username, email=user.email)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return db_user


@router.get("/users/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Get a user by ID."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user


@router.post("/responses", response_model=FormResponseRead)
async def submit_form_response(
    form_data: FormResponseCreate,
    db: Session = Depends(get_db)
):
    """Submit a form response and trigger AI analysis."""
    # Verify user exists
    user = db.query(User).filter(User.id == form_data.user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Validate category
    valid_categories = [
        "personalidad", "emociones", "recuerdos", "gustos",
        "relaciones", "decisiones", "rutina", "valores"
    ]
    if form_data.category not in valid_categories:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid category. Must be one of: {valid_categories}"
        )
    
    # Check if user already completed this category
    existing_response = db.query(FormResponse).filter(
        FormResponse.user_id == form_data.user_id,
        FormResponse.category == form_data.category
    ).first()
    
    if existing_response:
        # Update existing response
        existing_response.responses = form_data.responses
        existing_response.analyzed = 0
        existing_response.analysis_result = None
        db_response = existing_response
    else:
        # Create new response
        db_response = FormResponse(
            user_id=form_data.user_id,
            category=form_data.category,
            responses=form_data.responses
        )
        db.add(db_response)
    
    db.commit()
    db.refresh(db_response)
    
    # Perform AI analysis
    try:
        analysis_result = await openai_service.analyze_responses(
            category=form_data.category,
            responses=form_data.responses
        )
        
        # Update response with analysis
        db_response.analyzed = 1
        db_response.analysis_result = analysis_result
        
        # Update psychological profile
        profile_builder = ProfileBuilder(db)
        profile_builder.update_profile_with_analysis(
            user_id=form_data.user_id,
            category=form_data.category,
            analysis_result=analysis_result
        )
        
        db.commit()
        db.refresh(db_response)
        
    except Exception as e:
        # Log error but don't fail the request
        print(f"Analysis error: {e}")
        db_response.analyzed = 0
    
    return db_response


@router.get("/users/{user_id}/responses", response_model=List[FormResponseRead])
def get_user_responses(user_id: int, db: Session = Depends(get_db)):
    """Get all form responses for a user."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    responses = db.query(FormResponse).filter(
        FormResponse.user_id == user_id
    ).order_by(FormResponse.created_at.desc()).all()
    
    return responses


@router.get("/categories")
def get_categories():
    """Get all available form categories."""
    return {
        "categories": [
            {
                "id": "personalidad",
                "name": "Personalidad",
                "description": "Descubre tus rasgos fundamentales de personalidad",
                "questions_count": 10
            },
            {
                "id": "emociones",
                "name": "Emociones",
                "description": "Explora tu mundo emocional y patrones afectivos",
                "questions_count": 8
            },
            {
                "id": "recuerdos",
                "name": "Recuerdos",
                "description": "Analiza memorias significativas y su impacto",
                "questions_count": 7
            },
            {
                "id": "gustos",
                "name": "Gustos",
                "description": "Preferencias personales que revelan tu esencia",
                "questions_count": 9
            },
            {
                "id": "relaciones",
                "name": "Relaciones",
                "description": "Tu estilo de vinculación con otros",
                "questions_count": 8
            },
            {
                "id": "decisiones",
                "name": "Decisiones",
                "description": "Cómo procesas y tomas decisiones importantes",
                "questions_count": 7
            },
            {
                "id": "rutina",
                "name": "Rutina",
                "description": "Hábitos y estructuras que definen tu día",
                "questions_count": 8
            },
            {
                "id": "valores",
                "name": "Valores",
                "description": "Principios fundamentales que guían tu vida",
                "questions_count": 9
            }
        ]
    }
