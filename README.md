# Sistema Institucional de Evaluación Don Quijote (SIEDQ)

Aplicación web full-stack para reemplazar planillas de Excel y gestionar evaluaciones escolares.

## Stack
- **Backend:** Node.js + Express + TypeScript + Prisma (PostgreSQL)
- **Frontend:** React + TypeScript + Vite + Tailwind CSS
- **Autenticación:** JWT con roles `ADMIN` y `PROFESOR`

## Pre-requisitos
- Node.js 18+
- PostgreSQL 14+

## Configuración rápida
1. Clona el repositorio y duplica los archivos `.env.example` (no incluidos) según tus credenciales.
2. Posiciónate en la carpeta `backend` y ejecuta:
   ```bash
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed
   npm run dev
   ```
   El backend corre en `http://localhost:4000`.
3. En otra terminal, en `frontend`:
   ```bash
   npm install
   npm run dev
   ```
   El frontend corre en `http://localhost:5173`.

## Estructura
```
backend/
  prisma/schema.prisma      # Modelo de datos y migraciones
  src/                      # Código fuente Express
frontend/
  src/                      # SPA en React/TypeScript
```

## Roles y flujo
- **Admin:** gestionar docentes, grados, grupos, materias y asignaciones.
- **Profesor:** crear pruebas, configurar respuestas correctas, registrar respuestas de estudiantes, ver resultados y gráficos.

## Endpoints principales
- `POST /api/auth/login` — Login con JWT.
- Rutas admin: `/api/admin/teachers`, `/api/admin/grades`, `/api/admin/groups`, `/api/admin/subjects`, `/api/admin/assignments`.
- Rutas profesor: `/api/teacher/assignments`, `/api/teacher/tests`, `/api/teacher/tests/answer-keys`, `/api/teacher/tests/responses`, `/api/teacher/tests/results`, `/api/teacher/tests/summary`.

## Datos seed
Ejecuta `npm run seed` en backend para crear un admin (`admin@siedq.com / admin123`) y un profesor demo (`docente@siedq.com / profesor123`), además de un grado, grupo, materia, estudiantes y una prueba en borrador con claves de respuesta.
