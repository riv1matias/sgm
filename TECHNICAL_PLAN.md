# Plan Técnico - Sistema de Gestión de Tareas de Mantenimiento

## Stack Tecnológico Confirmado

### Frontend
- **Framework**: Next.js 14+ con App Router
- **Lenguaje**: TypeScript (modo estricto)
- **Estilos**: Tailwind CSS
- **Estado**: Zustand para estado global
- **Formularios**: React Hook Form + Zod
- **HTTP Client**: SWR para cache y sincronización
- **UI Components**: Radix UI + Tailwind
- **Iconos**: Lucide React

### Backend
- **Framework**: NestJS
- **Lenguaje**: TypeScript
- **Base de Datos**: PostgreSQL 15+
- **ORM**: Prisma
- **Autenticación**: JWT con Passport.js
- **Validación**: Class-validator + Class-transformer
- **Documentación**: Swagger/OpenAPI
- **Testing**: Jest + Supertest

### DevOps y Herramientas
- **Monorepo**: pnpm workspaces
- **Contenedores**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Linting**: ESLint + Prettier
- **Versionado**: Git con Conventional Commits
- **Despliegue**: Vercel (Frontend) + Railway/Heroku (Backend)

## Arquitectura del Sistema

### 1. Arquitectura de Alto Nivel

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Pages     │  │ Components  │  │   Hooks     │         │
│  │   (App      │  │     UI      │  │  Business   │         │
│  │   Router)   │  │             │  │   Logic     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Stores    │  │   Utils     │  │   Types     │         │
│  │  (Zustand)  │  │             │  │  (Shared)   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP/REST API
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                        Backend (NestJS)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │Controllers  │  │  Services   │  │   Guards    │         │
│  │             │  │  (Business  │  │ (Auth &     │         │
│  │             │  │   Logic)    │  │  Perms)     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   DTOs      │  │  Interceptors│  │  Filters    │         │
│  │(Validation) │  │             │  │ (Exception) │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
                                │
                                │ Prisma ORM
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                    Database (PostgreSQL)                    │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Core      │  │  Business   │  │   Audit     │         │
│  │  Tables     │  │   Tables    │  │   Tables    │         │
│  │ (Users,     │  │ (Tasks,     │  │ (AuditLog,  │         │
│  │  Roles)     │  │  Certs)     │  │  History)   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

### 2. Patrones Arquitectónicos

#### Backend - Arquitectura por Capas
```
Controller Layer    → Manejo de HTTP, validación de entrada
Service Layer       → Lógica de negocio, orquestación
Repository Layer    → Acceso a datos (Prisma)
Domain Layer        → Entidades y reglas de negocio
```

#### Frontend - Arquitectura por Componentes
```
Page Components     → Páginas completas (App Router)
Feature Components  → Componentes específicos de funcionalidad
UI Components       → Componentes reutilizables
Hooks              → Lógica de negocio reutilizable
Stores             → Estado global
```

## Estructura del Proyecto

### 1. Estructura de Monorepo
```
sgm-maintenance-system/
├── package.json                    # Configuración raíz del monorepo
├── pnpm-workspace.yaml            # Configuración de workspaces
├── .gitignore
├── .env.example
├── docker-compose.yml             # Entorno de desarrollo
├── README.md
├── SPECIFICATION.md               # Especificación del proyecto
├── MCP_RULES.md                   # Reglas MCP
├── DEVELOPMENT_RULES.md           # Reglas de desarrollo
├── TECHNICAL_PLAN.md              # Este archivo
│
├── apps/
│   ├── frontend/                  # Next.js App
│   │   ├── src/
│   │   │   ├── app/              # App Router pages
│   │   │   ├── components/       # Componentes React
│   │   │   ├── hooks/            # Custom hooks
│   │   │   ├── lib/              # Utilidades y configuración
│   │   │   ├── stores/           # Zustand stores
│   │   │   └── types/            # Tipos TypeScript
│   │   ├── public/               # Assets estáticos
│   │   ├── package.json
│   │   └── next.config.js
│   │
│   └── backend/                   # NestJS API
│       ├── src/
│       │   ├── modules/          # Módulos de la aplicación
│       │   │   ├── auth/         # Autenticación
│       │   │   ├── tasks/        # Gestión de tareas
│       │   │   ├── certificates/ # Certificados
│       │   │   ├── users/        # Gestión de usuarios
│       │   │   └── audit/        # Auditoría
│       │   ├── common/           # Componentes compartidos
│       │   │   ├── guards/       # Guards de autorización
│       │   │   ├── interceptors/ # Interceptors
│       │   │   ├── filters/      # Exception filters
│       │   │   └── decorators/   # Custom decorators
│       │   ├── config/           # Configuración
│       │   └── main.ts           # Punto de entrada
│       ├── prisma/               # Esquema y migraciones
│       ├── test/                 # Tests
│       ├── package.json
│       └── nest-cli.json
│
├── packages/
│   ├── shared/                   # Tipos y utilidades compartidas
│   │   ├── types/               # Interfaces y tipos
│   │   ├── utils/               # Funciones utilitarias
│   │   ├── constants/           # Constantes
│   │   └── package.json
│   │
│   ├── ui/                      # Componentes UI reutilizables
│   │   ├── components/          # Componentes base
│   │   ├── styles/              # Estilos globales
│   │   └── package.json
│   │
│   └── database/                # Esquema Prisma compartido
│       ├── schema.prisma        # Esquema de base de datos
│       ├── migrations/          # Migraciones
│       ├── seed/                # Datos iniciales
│       └── package.json
│
└── tools/
    ├── eslint-config/           # Configuración ESLint
    ├── typescript-config/       # Configuración TypeScript
    └── prettier-config/         # Configuración Prettier
```

### 2. Configuración de Workspaces
```yaml
# pnpm-workspace.yaml
packages:
  - 'apps/*'
  - 'packages/*'
  - 'tools/*'
```

## Decisiones Técnicas Clave

### 1. Base de Datos

#### Esquema de Datos
- **PostgreSQL**: Motor robusto con soporte para JSON, transacciones ACID
- **Prisma ORM**: Type safety, migraciones automáticas, cliente generado
- **Índices**: Optimizados para consultas frecuentes (status, createdAt, providerId)
- **Relaciones**: Bien definidas con foreign keys y constraints

#### Estrategia de Migraciones
```bash
# Desarrollo
npx prisma migrate dev --name feature_name

# Producción
npx prisma migrate deploy
```

### 2. Autenticación y Autorización

#### JWT Strategy
```typescript
// Payload del JWT
interface JwtPayload {
  sub: string;        // User ID
  email: string;
  role: string;
  regions: string[];  // Regiones asignadas
  iat: number;
  exp: number;
}
```

#### Sistema de Permisos ABAC
```typescript
// Matriz de permisos
interface PermissionMatrix {
  role: string;
  action: string;
  resourceType: string;
  conditions: {
    taskStatus?: TaskStatus[];
    userRegions?: string[];
    resourceOwner?: boolean;
  };
}
```

### 3. API Design

#### RESTful Endpoints
```
GET    /api/tasks              # Listar tareas
POST   /api/tasks              # Crear tarea
GET    /api/tasks/:id          # Obtener tarea
PUT    /api/tasks/:id          # Actualizar tarea
DELETE /api/tasks/:id          # Eliminar tarea

POST   /api/tasks/:id/certificate    # Emitir certificado
PUT    /api/tasks/:id/certificate    # Editar certificado
POST   /api/tasks/:id/approve        # Aprobar certificado
POST   /api/tasks/:id/observe        # Observar certificado
```

#### Response Format
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

### 4. Estado del Frontend

#### Zustand Store Structure
```typescript
interface AppStore {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  
  // Tasks
  tasks: Task[];
  selectedTask: Task | null;
  filters: TaskFilters;
  
  // UI
  loading: boolean;
  error: string | null;
  sidebarOpen: boolean;
}
```

#### SWR para Cache
```typescript
// Configuración SWR
const swrConfig = {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  dedupingInterval: 2000,
  errorRetryCount: 3,
};
```

## Configuración de Desarrollo

### 1. Docker Compose
```yaml
# docker-compose.yml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: sgm_maintenance
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
```

### 2. Variables de Entorno
```bash
# .env.example
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sgm_maintenance"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="1h"

# App
NODE_ENV="development"
PORT=3001

# Frontend
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
```

### 3. Scripts de Desarrollo
```json
{
  "scripts": {
    "dev": "concurrently \"pnpm --filter backend dev\" \"pnpm --filter frontend dev\"",
    "build": "pnpm --filter backend build && pnpm --filter frontend build",
    "test": "pnpm --filter backend test && pnpm --filter frontend test",
    "lint": "pnpm --filter backend lint && pnpm --filter frontend lint",
    "db:migrate": "pnpm --filter database migrate",
    "db:seed": "pnpm --filter database seed",
    "db:studio": "pnpm --filter database studio"
  }
}
```

## Estrategia de Testing

### 1. Backend Testing
```typescript
// Unit Tests
describe('TaskService', () => {
  // Tests de lógica de negocio
});

// Integration Tests
describe('TaskController (e2e)', () => {
  // Tests de endpoints completos
});

// Database Tests
describe('Prisma Schema', () => {
  // Tests de relaciones y constraints
});
```

### 2. Frontend Testing
```typescript
// Component Tests
describe('TaskCard', () => {
  // Tests de renderizado y interacciones
});

// Hook Tests
describe('useTaskActions', () => {
  // Tests de lógica de hooks
});

// Integration Tests
describe('Task Creation Flow', () => {
  // Tests de flujos completos
});
```

### 3. E2E Testing
```typescript
// Playwright Tests
describe('Task Management', () => {
  test('should create and approve task', async ({ page }) => {
    // Test completo del flujo de usuario
  });
});
```

## Estrategia de Despliegue

### 1. Ambientes
- **Development**: Local con Docker
- **Staging**: Vercel (Frontend) + Railway (Backend)
- **Production**: Vercel (Frontend) + Railway (Backend)

### 2. CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: pnpm install
      - run: pnpm test
      - run: pnpm lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        # Deploy frontend
      - name: Deploy to Railway
        # Deploy backend
```

## Métricas y Monitoreo

### 1. Performance Metrics
- **Frontend**: Core Web Vitals, bundle size, load time
- **Backend**: Response time, throughput, error rate
- **Database**: Query performance, connection pool

### 2. Business Metrics
- **Tasks**: Created, completed, cancelled per day
- **Certificates**: Issued, approved, observed
- **Users**: Active users, session duration

### 3. Error Tracking
- **Frontend**: Sentry para errores de cliente
- **Backend**: Logs estructurados con Winston
- **Database**: Query logs y slow queries

## Roadmap Técnico

### Fase 1: Fundación (Semanas 1-2)
- [ ] Configuración del monorepo
- [ ] Setup de Docker y base de datos
- [ ] Esquema Prisma básico
- [ ] Autenticación JWT
- [ ] Componentes UI base

### Fase 2: Core Backend (Semanas 3-4)
- [ ] Servicios de tareas
- [ ] Sistema de certificados
- [ ] Motor de autorización ABAC
- [ ] API endpoints completos

### Fase 3: Frontend (Semanas 5-6)
- [ ] Páginas principales
- [ ] Formularios de tareas
- [ ] Dashboard de administración
- [ ] Integración con API

### Fase 4: Testing y Deploy (Semanas 7-8)
- [ ] Tests unitarios e integración
- [ ] E2E testing
- [ ] Configuración de CI/CD
- [ ] Despliegue a producción

---

*Este plan técnico será actualizado conforme evolucione el proyecto y se tomen nuevas decisiones arquitectónicas.*
