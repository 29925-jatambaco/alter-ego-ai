from openai import OpenAI
from typing import Dict, Any, Optional
import json
from app.config import settings


class OpenAIService:
    """Service for interacting with OpenAI API for psychological analysis."""
    
    def __init__(self):
        self.client = None
        if settings.is_openai_configured:
            self.client = OpenAI(api_key=settings.openai_api_key)
    
    def _get_simulation_analysis(self, category: str, responses: Dict[str, Any]) -> Dict[str, Any]:
        """Generate simulated analysis when API key is not configured."""
        
        # Predefined simulation templates for each category
        simulation_templates = {
            "personalidad": {
                "traits": ["introvertido", "analítico", "creativo", "reservado"],
                "confidence_scores": {"introversion": 0.75, "analytical": 0.82, "creativity": 0.68},
                "summary": "Basado en tus respuestas, muestras tendencias hacia la introspección y el análisis profundo.",
                "recommendations": ["Explora actividades creativas", "Busca equilibrio social"]
            },
            "emociones": {
                "dominant_emotions": ["curiosidad", "determinación", "nostalgia"],
                "emotional_stability": 0.72,
                "patterns": ["Tendencia a procesar emociones internamente", "Alta conciencia emocional"],
                "summary": "Tu perfil emocional muestra una buena capacidad de regulación.",
                "recommendations": ["Practica mindfulness", "Lleva un diario emocional"]
            },
            "recuerdos": {
                "memory_type": "episódico-detallado",
                "emotional_connection": 0.85,
                "significant_themes": ["familia", "logros personales", "momentos de aprendizaje"],
                "summary": "Tus recuerdos revelan una fuerte conexión con experiencias formativas.",
                "recommendations": ["Documenta tus experiencias", "Reflexiona sobre patrones recurrentes"]
            },
            "gustos": {
                "aesthetic_preferences": ["minimalismo", "tecnología", "naturaleza"],
                "personality_indicators": ["aprecias la funcionalidad", "valoras la autenticidad"],
                "cultural_interests": ["ciencia ficción", "psicología", "innovación"],
                "summary": "Tus preferencias reflejan una personalidad orientada al futuro.",
                "recommendations": ["Explora nuevas experiencias culturales", "Conecta con personas afines"]
            },
            "relaciones": {
                "attachment_style": "seguro-independiente",
                "social_energy": "selectivo",
                "relationship_values": ["autenticidad", "profundidad", "confianza"],
                "summary": "Valoras relaciones profundas sobre cantidad.",
                "recommendations": ["Invierte en relaciones significativas", "Comunica tus necesidades"]
            },
            "decisiones": {
                "decision_style": "analítico-intuitivo",
                "risk_tolerance": 0.65,
                "influencing_factors": ["lógica", "valores personales", "impacto a largo plazo"],
                "summary": "Combina análisis racional con intuición en tus decisiones.",
                "recommendations": ["Confía más en tu intuición", "Evalúa opciones sistemáticamente"]
            },
            "rutina": {
                "structure_preference": "moderadamente-estructurado",
                "productivity_peaks": ["mañana", "noche tardía"],
                "habits_patterns": ["rituales matutinos", "bloques de trabajo profundo"],
                "summary": "Tu rutina refleja búsqueda de equilibrio entre estructura y flexibilidad.",
                "recommendations": ["Optimiza tus horas productivas", "Incorpora pausas estratégicas"]
            },
            "valores": {
                "core_values": ["autenticidad", "crecimiento", "libertad", "conocimiento"],
                "moral_orientation": "principios-personales",
                "life_priorities": ["desarrollo personal", "contribución significativa"],
                "summary": "Tus valores centrales guían decisiones alineadas con tu auténtico yo.",
                "recommendations": ["Revisa periódicamente tus valores", "Alinea acciones con principios"]
            }
        }
        
        # Get template for category or use default
        template = simulation_templates.get(category, simulation_templates["personalidad"])
        
        return {
            "category": category,
            "is_simulation": True,
            **template,
            "input_summary": f"Analizadas {len(responses)} respuestas de la categoría {category}"
        }
    
    async def analyze_responses(self, category: str, responses: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze form responses using OpenAI or simulation mode."""
        
        # Use simulation if no API key configured
        if not self.client or settings.simulation_mode:
            return self._get_simulation_analysis(category, responses)
        
        try:
            # Build prompt for OpenAI
            prompt = self._build_analysis_prompt(category, responses)
            
            response = self.client.chat.completions.create(
                model=settings.openai_model,
                messages=[
                    {
                        "role": "system",
                        "content": """Eres un psicólogo experto en análisis de personalidad. 
                        Analiza las respuestas del usuario y proporciona insights psicológicos profundos.
                        Responde ÚNICAMENTE con JSON válido en el siguiente formato:
                        {
                            "traits": [],
                            "confidence_scores": {},
                            "summary": "",
                            "recommendations": [],
                            "patterns": []
                        }"""
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                temperature=0.7,
                max_tokens=1000,
                response_format={"type": "json_object"}
            )
            
            # Parse response
            analysis_text = response.choices[0].message.content
            analysis = json.loads(analysis_text)
            analysis["is_simulation"] = False
            analysis["category"] = category
            
            return analysis
            
        except Exception as e:
            # Fallback to simulation on error
            print(f"OpenAI API error: {e}")
            simulation = self._get_simulation_analysis(category, responses)
            simulation["error_fallback"] = str(e)
            return simulation
    
    def _build_analysis_prompt(self, category: str, responses: Dict[str, Any]) -> str:
        """Build the prompt for OpenAI analysis."""
        
        category_descriptions = {
            "personalidad": "Personalidad y características fundamentales",
            "emociones": "Patrones emocionales y regulación",
            "recuerdos": "Memorias significativas y su impacto",
            "gustos": "Preferencias personales e intereses",
            "relaciones": "Estilos relacionales y vínculos",
            "decisiones": "Procesos de toma de decisiones",
            "rutina": "Hábitos y estructuras diarias",
            "valores": "Valores fundamentales y principios"
        }
        
        description = category_descriptions.get(category, category)
        
        # Format responses as text
        responses_text = "\n".join([f"- {key}: {value}" for key, value in responses.items()])
        
        return f"""
        Categoría de análisis: {description}
        
        Respuestas del usuario:
        {responses_text}
        
        Proporciona un análisis psicológico detallado basado en estas respuestas.
        Incluye traits de personalidad, patrones detectados, y recomendaciones personalizadas.
        """

# Singleton instance
openai_service = OpenAIService()
