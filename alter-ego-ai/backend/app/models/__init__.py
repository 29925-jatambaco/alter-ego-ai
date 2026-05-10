from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class User(Base):
    """User model for storing user information."""
    
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    form_responses = relationship("FormResponse", back_populates="user", cascade="all, delete-orphan")
    psychological_profile = relationship("PsychologicalProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    
    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }


class FormResponse(Base):
    """Model for storing form responses from users."""
    
    __tablename__ = "form_responses"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    category = Column(String(50), nullable=False)  # personalidad, emociones, recuerdos, etc.
    responses = Column(JSON, nullable=False)  # Store form answers as JSON
    analyzed = Column(Integer, default=0)  # 0 = not analyzed, 1 = analyzed
    analysis_result = Column(JSON, nullable=True)  # AI analysis results
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="form_responses")
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "category": self.category,
            "responses": self.responses,
            "analyzed": bool(self.analyzed),
            "analysis_result": self.analysis_result,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }


class PsychologicalProfile(Base):
    """Model for storing the progressive psychological profile of a user."""
    
    __tablename__ = "psychological_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    profile_data = Column(JSON, nullable=False)  # Complete psychological profile as JSON
    personality_traits = Column(JSON, nullable=True)  # Extracted personality traits
    emotional_patterns = Column(JSON, nullable=True)  # Emotional patterns detected
    behavioral_insights = Column(JSON, nullable=True)  # Behavioral insights
    last_updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="psychological_profile")
    
    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "profile_data": self.profile_data,
            "personality_traits": self.personality_traits,
            "emotional_patterns": self.emotional_patterns,
            "behavioral_insights": self.behavioral_insights,
            "last_updated": self.last_updated.isoformat() if self.last_updated else None
        }
