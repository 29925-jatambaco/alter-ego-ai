export interface User {
  id: number;
  username: string;
  email?: string | null;
  created_at: string;
}

export interface FormResponse {
  id: number;
  user_id: number;
  category: string;
  responses: Record<string, any>;
  analyzed: boolean;
  analysis_result?: AnalysisResult | null;
  created_at: string;
}

export interface AnalysisResult {
  category: string;
  traits?: string[];
  confidence_scores?: Record<string, number>;
  summary: string;
  recommendations: string[];
  patterns?: string[];
  dominant_emotions?: string[];
  emotional_stability?: number;
  is_simulation: boolean;
  [key: string]: any;
}

export interface PsychologicalProfile {
  id: number;
  user_id: number;
  profile_data: ProfileData;
  personality_traits: Record<string, any>;
  emotional_patterns: Record<string, any>;
  behavioral_insights: Record<string, any>;
  last_updated: string;
}

export interface ProfileData {
  categories_completed: string[];
  total_analyses: number;
  created_at: string;
  version: string;
  [key: string]: any;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  questions_count: number;
  icon?: string;
}

export interface DashboardStats {
  user_id: number;
  total_forms_completed: number;
  analyzed_forms: number;
  categories_completed: string[];
  completion_percentage: number;
  forms_by_category: Record<string, number>;
  recent_analyses: RecentAnalysis[];
  activity_last_7_days: ActivityData[];
  emotion_stability_trend: EmotionTrend[];
}

export interface RecentAnalysis {
  id: number;
  category: string;
  summary: string;
  created_at: string;
  is_simulation: boolean;
}

export interface ActivityData {
  date: string;
  count: number;
}

export interface EmotionTrend {
  category: string;
  score: number;
  date: string;
}

export interface ProgressData {
  user_id: number;
  overall_completion: number;
  categories: CategoryProgress[];
  traits_identified: number;
  total_analyses: number;
}

export interface CategoryProgress {
  id: string;
  name: string;
  icon: string;
  completed: boolean;
  percentage: number;
}

export interface CreateUserRequest {
  username: string;
  email?: string;
}

export interface SubmitFormRequest {
  user_id: number;
  category: string;
  responses: Record<string, any>;
}

// Form Questions by Category
export interface FormQuestion {
  id: string;
  question: string;
  type: 'text' | 'select' | 'scale' | 'multiselect';
  options?: string[];
  min?: number;
  max?: number;
  minLabel?: string;
  maxLabel?: string;
}

export const FORM_QUESTIONS: Record<string, FormQuestion[]> = {
  personalidad: [
    { id: 'p1', question: '¿Cómo te describirías en una palabra?', type: 'text' },
    { id: 'p2', question: '¿Prefieres actividades solitarias o grupales?', type: 'select', options: ['Solitarias', 'Grupales', 'Ambas por igual'] },
    { id: 'p3', question: '¿Eres más racional o emocional?', type: 'scale', min: 1, max: 10, minLabel: 'Racional', maxLabel: 'Emocional' },
    { id: 'p4', question: '¿Te consideras introvertido o extrovertido?', type: 'scale', min: 1, max: 10, minLabel: 'Introvertido', maxLabel: 'Extrovertido' },
    { id: 'p5', question: '¿Qué valoras más?', type: 'select', options: ['Estabilidad', 'Aventura', 'Creatividad', 'Seguridad'] },
    { id: 'p6', question: '¿Cómo manejas el estrés?', type: 'text' },
    { id: 'p7', question: '¿Eres planificador o espontáneo?', type: 'scale', min: 1, max: 10, minLabel: 'Planificador', maxLabel: 'Espontáneo' },
    { id: 'p8', question: '¿Qué te motiva diariamente?', type: 'text' },
    { id: 'p9', question: '¿Te adaptas fácilmente al cambio?', type: 'scale', min: 1, max: 10, minLabel: 'Resistente', maxLabel: 'Flexible' },
    { id: 'p10', question: 'Describe tu energía social', type: 'text' },
  ],
  emociones: [
    { id: 'e1', question: '¿Qué emoción experimentas con más frecuencia?', type: 'select', options: ['Alegría', 'Tristeza', 'Ansiedad', 'Calma', 'Ira', 'Miedo'] },
    { id: 'e2', question: '¿Cómo expresas tus emociones?', type: 'text' },
    { id: 'e3', question: 'Del 1 al 10, ¿qué tan estable te sientes emocionalmente?', type: 'scale', min: 1, max: 10 },
    { id: 'e4', question: '¿Qué desencadena tu ansiedad?', type: 'text' },
    { id: 'e5', question: '¿Lloras con facilidad?', type: 'select', options: ['Nunca', 'Raramente', 'A veces', 'Frecuentemente'] },
    { id: 'e6', question: '¿Cómo manejas la frustración?', type: 'text' },
    { id: 'e7', question: '¿Eres optimista o pesimista?', type: 'scale', min: 1, max: 10, minLabel: 'Pesimista', maxLabel: 'Optimista' },
    { id: 'e8', question: 'Describe un momento de felicidad intensa', type: 'text' },
  ],
  recuerdos: [
    { id: 'r1', question: '¿Cuál es tu recuerdo más antiguo?', type: 'text' },
    { id: 'r2', question: '¿Qué recuerdo te define como persona?', type: 'text' },
    { id: 'r3', question: '¿Tiendes a idealizar el pasado?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 'r4', question: '¿Qué evento cambió tu vida?', type: 'text' },
    { id: 'r5', question: '¿Conservas objetos del pasado?', type: 'select', options: ['No', 'Algunos', 'Muchos'] },
    { id: 'r6', question: '¿Perdonas fácilmente?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 'r7', question: 'Describe un momento de orgullo personal', type: 'text' },
  ],
  gustos: [
    { id: 'g1', question: '¿Qué tipo de música escuchas?', type: 'text' },
    { id: 'g2', question: '¿Preferencias estéticas?', type: 'multiselect', options: ['Minimalista', 'Colorido', 'Oscuro', 'Natural', 'Tecnológico', 'Vintage'] },
    { id: 'g3', question: '¿Comida favorita?', type: 'text' },
    { id: 'g4', question: '¿Hobbies principales?', type: 'text' },
    { id: 'g5', question: '¿Libro o película que te marcó?', type: 'text' },
    { id: 'g6', question: '¿Colores preferidos?', type: 'multiselect', options: ['Negro', 'Blanco', 'Azul', 'Rojo', 'Verde', 'Morado', 'Neón'] },
    { id: 'g7', question: '¿Entorno ideal?', type: 'select', options: ['Ciudad', 'Naturaleza', 'Playa', 'Montaña', 'Espacio'] },
    { id: 'g8', question: '¿Tecnología: amor u odio?', type: 'scale', min: 1, max: 10, minLabel: 'Odio', maxLabel: 'Amor' },
    { id: 'g9', question: 'Describe tu estilo personal', type: 'text' },
  ],
  relaciones: [
    { id: 're1', question: '¿Cuántas personas cercanas tienes?', type: 'select', options: ['0-2', '3-5', '6-10', 'Más de 10'] },
    { id: 're2', question: '¿Confías fácilmente?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 're3', question: '¿Qué buscas en una relación?', type: 'text' },
    { id: 're4', question: '¿Eres líder o seguidor?', type: 'scale', min: 1, max: 10, minLabel: 'Seguidor', maxLabel: 'Líder' },
    { id: 're5', question: '¿Cómo manejas los conflictos?', type: 'text' },
    { id: 're6', question: '¿Valoras la independencia?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Mucho' },
    { id: 're7', question: '¿Expresas afecto fácilmente?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 're8', question: 'Describe tu círculo social ideal', type: 'text' },
  ],
  decisiones: [
    { id: 'd1', question: '¿Analizas mucho antes de decidir?', type: 'scale', min: 1, max: 10, minLabel: 'Impulsivo', maxLabel: 'Analítico' },
    { id: 'd2', question: '¿Te arrepientes frecuentemente?', type: 'scale', min: 1, max: 10, minLabel: 'Nunca', maxLabel: 'Siempre' },
    { id: 'd3', question: '¿Pides consejo antes de decidir?', type: 'select', options: ['Nunca', 'A veces', 'Siempre'] },
    { id: 'd4', question: '¿Decisión más difícil tomada?', type: 'text' },
    { id: 'd5', question: '¿Sigues tu intuición?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Siempre' },
    { id: 'd6', question: '¿Evitas o enfrentas decisiones difíciles?', type: 'select', options: ['Evito', 'Enfrento', 'Depende'] },
    { id: 'd7', question: 'Describe tu proceso de decisión típico', type: 'text' },
  ],
  rutina: [
    { id: 'ru1', question: '¿Eres madrugador o nocturno?', type: 'select', options: ['Madrugador', 'Nocturno', 'Indistinto'] },
    { id: 'ru2', question: '¿Horas de sueño promedio?', type: 'scale', min: 4, max: 12 },
    { id: 'ru3', question: '¿Tu rutina es estructurada?', type: 'scale', min: 1, max: 10, minLabel: 'Caótica', maxLabel: 'Estructurada' },
    { id: 'ru4', question: '¿Ritual matutino?', type: 'text' },
    { id: 'ru5', question: '¿Productividad máxima?', type: 'select', options: ['Mañana', 'Tarde', 'Noche'] },
    { id: 'ru6', question: '¿Haces ejercicio regularmente?', type: 'scale', min: 1, max: 10, minLabel: 'Nunca', maxLabel: 'Diario' },
    { id: 'ru7', question: '¿Cómo gestionas tu tiempo?', type: 'text' },
    { id: 'ru8', question: 'Describe un día perfecto para ti', type: 'text' },
  ],
  valores: [
    { id: 'v1', question: '¿Valor más importante?', type: 'select', options: ['Honestidad', 'Lealtad', 'Libertad', 'Justicia', 'Amor', 'Éxito'] },
    { id: 'v2', question: '¿Crees en algo superior?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 'v3', question: '¿Qué legado quieres dejar?', type: 'text' },
    { id: 'v4', question: '¿Priorizas trabajo o vida personal?', type: 'select', options: ['Trabajo', 'Vida personal', 'Equilibrio'] },
    { id: 'v5', question: '¿Te consideras ético?', type: 'scale', min: 1, max: 10, minLabel: 'No', maxLabel: 'Sí' },
    { id: 'v6', question: '¿Qué injusticia te afecta más?', type: 'text' },
    { id: 'v7', question: '¿Cambiarías principios por beneficio?', type: 'scale', min: 1, max: 10, minLabel: 'Sí', maxLabel: 'Nunca' },
    { id: 'v8', question: '¿Define tu propósito de vida', type: 'text' },
    { id: 'v9', question: '¿Qué significa éxito para ti?', type: 'text' },
  ],
};
