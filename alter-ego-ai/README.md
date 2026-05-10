# Alter Ego AI - Perfil Psicológico con IA

Un proyecto fullstack que utiliza inteligencia artificial para crear perfiles psicológicos progresivos a través de 8 categorías de análisis.

## 🎯 Características

- **8 Categorías de Análisis:**
  - 🎭 Personalidad
  - 💫 Emociones
  - 💭 Recuerdos
  - ❤️ Gustos
  - 🤝 Relaciones
  - ⚖️ Decisiones
  - 📅 Rutina
  - 🌟 Valores

- **Análisis con IA:** OpenAI GPT-4o-mini (con modo simulación si no hay API key)
- **Perfil Progresivo:** JSON que se enriquece con cada formulario completado
- **Dashboard Interactivo:** Estadísticas, gráficos y visualizaciones
- **UI Cyberpunk/Black Mirror:** Tema oscuro con neón (cyan, purple, pink)

## 🛠️ Stack Tecnológico

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (animaciones)
- Recharts (gráficos)
- React Router DOM

### Backend
- FastAPI
- Python 3.11
- SQLAlchemy
- Alembic (migrations)
- OpenAI SDK
- SQLite

## 📁 Estructura del Proyecto

```
alter-ego-ai/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app
│   │   ├── config.py            # Configuración
│   │   ├── database.py          # DB connection
│   │   ├── models/              # SQLAlchemy models
│   │   ├── schemas/             # Pydantic schemas
│   │   ├── routes/              # API endpoints
│   │   └── services/            # Business logic
│   ├── alembic/                 # Migrations
│   ├── requirements.txt
│   └── alembic.ini
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API client
│   │   ├── types/               # TypeScript types
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🚀 Instalación y Ejecución

### 1. Clonar el repositorio

```bash
cd alter-ego-ai
```

### 2. Configurar Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate  # Windows

# Instalar dependencias
pip install -r requirements.txt

# Copiar archivo de entorno
cp ../.env.example .env

# Editar .env con tu configuración (opcional)
# OPENAI_API_KEY=tu_api_key (si quieres usar IA real)
# SIMULATION_MODE=true (para modo simulación)

# Ejecutar migraciones
alembic upgrade head

# Iniciar servidor
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

El backend estará disponible en `http://localhost:8000`

### 3. Configurar Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📡 API Endpoints

### Usuarios
- `POST /api/forms/users` - Crear usuario
- `GET /api/forms/users/{user_id}` - Obtener usuario

### Formularios
- `GET /api/forms/categories` - Listar categorías
- `POST /api/forms/responses` - Enviar respuesta de formulario
- `GET /api/forms/users/{user_id}/responses` - Obtener respuestas

### Perfil
- `GET /api/profile/users/{user_id}` - Obtener perfil psicológico
- `GET /api/profile/users/{user_id}/emotions` - Timeline emocional
- `GET /api/profile/users/{user_id}/traits` - Rasgos de personalidad
- `GET /api/profile/users/{user_id}/recommendations` - Recomendaciones

### Dashboard
- `GET /api/dashboard/users/{user_id}/stats` - Estadísticas completas
- `GET /api/dashboard/users/{user_id}/progress` - Progreso por categoría

## 🔧 Configuración

### Variables de Entorno (.env)

```env
# OpenAI (opcional)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini

# Backend
BACKEND_HOST=0.0.0.0
BACKEND_PORT=8000
DATABASE_URL=sqlite:///./alter_ego.db

# Frontend
FRONTEND_URL=http://localhost:5173

# Simulación
SIMULATION_MODE=true
```

## 🎨 Tema Visual

El proyecto utiliza un tema cyberpunk/Black Mirror con:

- **Colores principales:**
  - Fondo: `bg-gray-900` (#0a0a0f)
  - Texto destacado: `text-cyan-400` (#00ffff)
  - Bordes: `border-purple-500` (#bd00ff)
  - Acentos: pink (#ff00ff), yellow (#ffee00)

- **Efectos:**
  - Sombras de neón
  - Gradientes cian-púrpura
  - Animaciones suaves con Framer Motion
  - Grid pattern de fondo

## 🧪 Modo Simulación

Si no configuras una API key de OpenAI, el sistema funciona en **modo simulación**:

- Los análisis se generan automáticamente con plantillas predefinidas
- Cada categoría tiene respuestas simuladas coherentes
- Ideal para desarrollo y testing

## 📊 Flujo de Usuario

1. **Onboarding:** El usuario crea su perfil con nombre de usuario
2. **Dashboard:** Ve su progreso general (0% inicialmente)
3. **Selección:** Elige una categoría pendiente
4. **Formulario:** Responde 7-10 preguntas
5. **Análisis:** La IA procesa las respuestas
6. **Perfil Actualizado:** El dashboard muestra nuevo progreso
7. **Repetir:** Completa las 8 categorías para perfil completo

## 🔐 Privacidad

- Los datos se almacenan localmente en SQLite
- No hay autenticación compleja (proyecto demo)
- Los usuarios se identifican por ID en localStorage

## 🐛 Solución de Problemas

### Backend no responde
```bash
# Verificar que el puerto 8000 esté libre
lsof -i :8000

# Reiniciar el servidor
pkill -f uvicorn
uvicorn app.main:app --reload
```

### Frontend no conecta al backend
- Verificar CORS en `backend/app/main.py`
- Confirmar que `FRONTEND_URL` en `.env` sea correcto
- Revisar proxy en `frontend/vite.config.ts`

### Error de migraciones
```bash
cd backend
alembic downgrade base
alembic upgrade head
```

## 📝 Licencia

MIT License - Proyecto educativo/demo

---

**Alter Ego AI** © 2024 - Descubre quién eres realmente 🧠✨
