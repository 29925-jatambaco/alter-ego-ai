from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime


# User Schemas
class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: Optional[str] = Field(None, max_length=100)


class UserCreate(UserBase):
    pass


class UserResponse(UserBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# Form Response Schemas
class FormResponseBase(BaseModel):
    category: str = Field(..., description="Form category: personalidad, emociones, recuerdos, gustos, relaciones, decisiones, rutina, valores")
    responses: Dict[str, Any] = Field(..., description="Form answers as key-value pairs")


class FormResponseCreate(FormResponseBase):
    user_id: int


class FormResponseUpdate(BaseModel):
    analyzed: Optional[int] = None
    analysis_result: Optional[Dict[str, Any]] = None


class FormResponseRead(FormResponseBase):
    id: int
    user_id: int
    analyzed: bool
    analysis_result: Optional[Dict[str, Any]] = None
    created_at: datetime
    
    class Config:
        from_attributes = True


# Psychological Profile Schemas
class PsychologicalProfileBase(BaseModel):
    profile_data: Dict[str, Any]
    personality_traits: Optional[Dict[str, Any]] = None
    emotional_patterns: Optional[Dict[str, Any]] = None
    behavioral_insights: Optional[Dict[str, Any]] = None


class PsychologicalProfileCreate(PsychologicalProfileBase):
    user_id: int


class PsychologicalProfileUpdate(BaseModel):
    profile_data: Optional[Dict[str, Any]] = None
    personality_traits: Optional[Dict[str, Any]] = None
    emotional_patterns: Optional[Dict[str, Any]] = None
    behavioral_insights: Optional[Dict[str, Any]] = None


class PsychologicalProfileRead(PsychologicalProfileBase):
    id: int
    user_id: int
    last_updated: datetime
    
    class Config:
        from_attributes = True


# Dashboard Schemas
class DashboardStats(BaseModel):
    total_forms_completed: int
    categories_completed: List[str]
    completion_percentage: float
    forms_by_category: Dict[str, int]
    recent_analyses: List[Dict[str, Any]]


# Analysis Request/Response
class AnalysisRequest(BaseModel):
    category: str
    responses: Dict[str, Any]
    user_id: int


class AnalysisResponse(BaseModel):
    success: bool
    analysis: Dict[str, Any]
    message: str
