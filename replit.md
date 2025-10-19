# TicNote - Aplicación de Notas de Reuniones con IA

## Descripción General
TicNote es una aplicación web moderna que permite grabar reuniones, transcribirlas automáticamente y generar resúmenes inteligentes usando inteligencia artificial. La aplicación está inspirada en [ticnote.com](https://ticnote.com/es/) y proporciona una experiencia completa de toma de notas profesional.

## Funcionalidades Principales

### ✅ Grabación y Transcripción
- **Grabación de audio del navegador** con acceso al micrófono del usuario
- **Visualización de forma de onda en tiempo real** durante la grabación
- **Transcripción en tiempo real** usando Web Speech API
- **Transcripción mejorada con OpenAI Whisper** para mayor precisión
- Controles de grabación: iniciar, pausar, reanudar, detener

### ✅ Procesamiento con IA
- **Generación automática de resúmenes** usando OpenAI GPT-5
- **Puntos clave** extraídos de cada reunión
- **Elementos de acción** identificados automáticamente
- **Método Cornell** para organización de notas (claves, notas, resumen)
- **Etiquetas automáticas** generadas por contexto

### ✅ Gestión de Notas
- **CRUD completo** de notas de reuniones
- **Sistema de plantillas** para diferentes tipos de reuniones:
  - General
  - Llamada de Ventas
  - 1-a-1
  - Standup de Equipo
  - Entrevista de Investigación
  - Descubrimiento de Clientes
  - Planificación de Sprint
- **Búsqueda** por título y contenido
- **Filtrado por etiquetas** con vista previa en línea
- **Exportación** en Markdown (.md) o Texto Plano (.txt)

### ✅ Diseño Profesional
- **Dark mode** por defecto con toggle a modo claro
- **Navegación con sidebar** (componente Shadcn)
- **Diseño responsivo** para todos los dispositivos
- **Animaciones sutiles** y transiciones suaves
- **Colores profesionales** (tema púrpura principal)
- **Tipografía cuidada** (Inter para UI, JetBrains Mono para código)

## Arquitectura Técnica

### Frontend
- **React** con TypeScript
- **Wouter** para routing
- **TanStack Query** (React Query v5) para state management
- **Shadcn UI** para componentes
- **Tailwind CSS** para estilos
- **date-fns** para formateo de fechas

### Backend
- **Express.js** con TypeScript
- **OpenAI API**:
  - Whisper para transcripción de audio
  - GPT-5 para generación de resúmenes
- **Multer** para manejo de archivos de audio
- **In-memory storage** (MemStorage) para datos

### Integraciones
- **OpenAI API** (javascript_openai blueprint)
  - Whisper-1 para transcripción
  - GPT-5 (último modelo, agosto 2025) para resúmenes
- **Web Speech API** para transcripción en tiempo real

## Estructura del Proyecto

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── app-sidebar.tsx           # Navegación lateral
│   │   │   ├── waveform-visualizer.tsx   # Visualización de audio
│   │   │   ├── recording-controls.tsx    # Controles de grabación
│   │   │   ├── template-selector.tsx     # Selector de plantillas
│   │   │   ├── note-card.tsx             # Tarjeta de nota
│   │   │   ├── cornell-notes.tsx         # Vista método Cornell
│   │   │   └── export-dialog.tsx         # Diálogo de exportación
│   │   ├── pages/
│   │   │   ├── recorder.tsx              # Página de grabación
│   │   │   ├── notes-list.tsx            # Lista de notas
│   │   │   ├── note-detail.tsx           # Detalle de nota
│   │   │   ├── templates.tsx             # Galería de plantillas
│   │   │   ├── tags.tsx                  # Gestión de etiquetas
│   │   │   └── settings.tsx              # Configuración
│   │   ├── App.tsx                       # Componente raíz
│   │   └── index.css                     # Estilos globales
│   └── index.html
├── server/
│   ├── routes.ts                         # Endpoints API
│   ├── storage.ts                        # Interface de almacenamiento
│   └── openai.ts                         # Servicio de OpenAI
├── shared/
│   └── schema.ts                         # Esquemas compartidos
├── design_guidelines.md                  # Guía de diseño
└── replit.md                             # Este archivo
```

## API Endpoints

### Notas de Reuniones
- `GET /api/notes` - Obtener todas las notas
- `GET /api/notes/:id` - Obtener una nota específica
- `POST /api/notes` - Crear nueva nota (con audio opcional)
- `PATCH /api/notes/:id` - Actualizar nota
- `DELETE /api/notes/:id` - Eliminar nota

## Flujo de Uso

1. **Grabar**: El usuario inicia una grabación desde la página principal
2. **Transcribir**: El audio se transcribe en tiempo real con Web Speech API
3. **Guardar**: Al detener, se envía al backend para procesamiento
4. **Procesar**: OpenAI Whisper mejora la transcripción y GPT-5 genera el resumen
5. **Organizar**: La nota se guarda con puntos clave, acciones, método Cornell y etiquetas
6. **Buscar**: El usuario puede buscar, filtrar y exportar sus notas

## Variables de Entorno

```bash
OPENAI_API_KEY=sk-...    # Requerida para transcripción y resúmenes
SESSION_SECRET=...        # Opcional para sesiones
```

## Desarrollo

### Iniciar la aplicación
```bash
npm run dev
```

La aplicación se ejecuta en `http://localhost:5000`

### Tecnologías Clave
- **Dark Mode**: Implementado con clase `.dark` en HTML
- **Responsive**: Mobile-first con breakpoints de Tailwind
- **Accessibility**: ARIA labels y navegación por teclado
- **Performance**: Code splitting y lazy loading
- **Security**: Validación con Zod, sanitización de inputs

## Estado Actual

### ✅ Completado
- [x] Todos los componentes frontend con diseño profesional
- [x] Sistema de grabación con visualización de onda
- [x] Transcripción en tiempo real y con Whisper
- [x] Generación de resúmenes con GPT-5
- [x] CRUD completo de notas
- [x] Sistema de plantillas
- [x] Búsqueda y filtrado por etiquetas
- [x] Exportación en múltiples formatos
- [x] Dark mode con toggle
- [x] Diseño responsivo
- [x] Validación de datos con Zod
- [x] Manejo de errores robusto

### 🚀 Próximas Mejoras Sugeridas
- [ ] Soporte para múltiples idiomas de transcripción
- [ ] Visualización de mapa mental de resúmenes
- [ ] Asistente de IA conversacional (Shadow AI)
- [ ] Vinculación automática entre reuniones relacionadas
- [ ] Exportación a PDF
- [ ] Integración con Slack/email
- [ ] Almacenamiento en base de datos PostgreSQL
- [ ] Autenticación de usuarios
- [ ] Compartir notas con colaboradores

## Notas de Implementación

### Decisiones Técnicas
1. **In-memory storage**: Se eligió para simplicidad y rapidez en el MVP
2. **Web Speech API + Whisper**: Doble transcripción para mejor precisión
3. **GPT-5**: Modelo más reciente para resúmenes de alta calidad
4. **Shadcn UI**: Sistema de diseño consistente y accesible
5. **Método Cornell**: Formato pedagógico reconocido para notas

### Mejoras de Calidad
- Todos los endpoints validan con Zod schemas
- Transcripción puede venir de audio o texto
- Tags page muestra notas filtradas in-place
- Estados de carga y error hermosos en toda la app
- Diseño siguiendo guidelines profesionales

## Fecha de Creación
Octubre 19, 2025
