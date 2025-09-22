# Sistema de Gestión de Tareas de Mantenimiento (SGM)

Un sistema fullstack de nivel empresarial para la gestión de tareas de mantenimiento en el sector de telecomunicaciones, desarrollado con TypeScript, Next.js, NestJS y PostgreSQL.

## 🚀 Características Principales

- **Gestión Completa de Tareas**: Creación, asignación y seguimiento de tareas de mantenimiento
- **Sistema de Certificación**: Emisión y aprobación de certificados con cálculo automático de costos
- **Flujo de Aprobaciones Multicapa**: Supervisor → Administración → Gerente → CERCO
- **Control de Acceso Granular**: Sistema ABAC basado en roles, estados y regiones
- **Auditoría Inmutable**: Registro completo de todas las acciones del sistema
- **Interfaz Moderna**: UI responsiva con Tailwind CSS y componentes reutilizables

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 14+** con App Router
- **TypeScript** (modo estricto)
- **Tailwind CSS** para estilos
- **Zustand** para gestión de estado
- **React Hook Form + Zod** para formularios
- **SWR** para cache y sincronización

### Backend
- **NestJS** framework
- **TypeScript**
- **PostgreSQL** base de datos
- **Prisma** ORM
- **JWT** autenticación
- **Class-validator** para validación

### DevOps
- **Docker** para contenedores
- **pnpm** workspaces para monorepo
- **ESLint + Prettier** para calidad de código
- **Jest** para testing

## 📋 Requisitos Previos

- Node.js 18+ 
- pnpm 8+
- Docker y Docker Compose
- PostgreSQL 15+ (o usar Docker)

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio
```bash
git clone https://github.com/your-org/sgm-maintenance-system.git
cd sgm-maintenance-system
```

### 2. Instalar Dependencias
```bash
pnpm install
```

### 3. Configurar Variables de Entorno
```bash
cp env.example .env
# Editar .env con tus configuraciones
```

### 4. Levantar Base de Datos
```bash
pnpm docker:up
```

### 5. Ejecutar Migraciones
```bash
pnpm db:migrate
```

### 6. Sembrar Datos Iniciales
```bash
pnpm db:seed
```

### 7. Iniciar Desarrollo
```bash
pnpm dev
```

La aplicación estará disponible en:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Prisma Studio**: http://localhost:5555

## 📁 Estructura del Proyecto

```
sgm-maintenance-system/
├── apps/
│   ├── frontend/          # Next.js App
│   └── backend/           # NestJS API
├── packages/
│   ├── shared/            # Tipos y utilidades
│   ├── ui/                # Componentes UI
│   └── database/          # Esquema Prisma
├── tools/                 # Configuraciones compartidas
├── docs/                  # Documentación
└── SPECIFICATION.md       # Especificación del proyecto
```

## 🧪 Testing

```bash
# Ejecutar todos los tests
pnpm test

# Tests en modo watch
pnpm test:watch

# Tests específicos
pnpm --filter backend test
pnpm --filter frontend test
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
pnpm dev                 # Iniciar frontend y backend
pnpm build              # Construir para producción
pnpm test               # Ejecutar tests
pnpm lint               # Verificar código
pnpm format             # Formatear código

# Base de datos
pnpm db:migrate         # Ejecutar migraciones
pnpm db:seed            # Sembrar datos
pnpm db:studio          # Abrir Prisma Studio
pnpm db:reset           # Resetear base de datos

# Docker
pnpm docker:up          # Levantar contenedores
pnpm docker:down        # Detener contenedores
pnpm docker:logs        # Ver logs
```

## 📚 Documentación

- [Especificación del Proyecto](./SPECIFICATION.md)
- [Reglas MCP y Desarrollo](./MCP_RULES.md)
- [Estándares de Desarrollo](./DEVELOPMENT_RULES.md)
- [Plan Técnico](./TECHNICAL_PLAN.md)

## 🔐 Autenticación y Roles

El sistema implementa un sistema de roles granular:

- **Superadministrador**: Acceso total al sistema
- **Creador de Tareas**: Creación y gestión de tareas
- **Proveedor**: Emisión de certificados
- **Supervisor**: Aprobación de certificados
- **Administración**: Gestión administrativa
- **Gerente**: Aprobación de alto nivel
- **CERCO**: Aprobación final
- **Auditoría**: Solo lectura

## 🔄 Flujo de Trabajo

1. **Creación**: Usuario crea tarea y asigna proveedor
2. **Asignación**: Administración asigna Work Order
3. **Certificación**: Proveedor emite certificado
4. **Aprobación**: Flujo multicapa de aprobaciones
5. **Pago**: Tarea pasa a estado "Pasada a Pago"

## 🚀 Despliegue

### Desarrollo
```bash
pnpm dev
```

### Producción
```bash
pnpm build
pnpm start
```

### Docker
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Convenciones de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add task creation endpoint
fix: resolve JWT token expiration issue
docs: update API documentation
refactor: extract TaskCard component
test: add unit tests for TaskService
```

## 🐛 Reportar Bugs

Por favor, usa el sistema de issues de GitHub para reportar bugs. Incluye:

- Descripción detallada del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Screenshots si aplica
- Información del entorno

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👥 Equipo

- **Desarrollo**: Equipo SGM
- **Arquitectura**: Especialistas en Full Stack
- **UI/UX**: Diseñadores de experiencia

## 📞 Soporte

Para soporte técnico o preguntas:

- 📧 Email: support@sgm-maintenance.com
- 📱 Slack: #sgm-maintenance-support
- 📖 Wiki: [Documentación Interna](https://wiki.sgm-maintenance.com)

---

**Desarrollado con ❤️ para optimizar la gestión de mantenimiento en telecomunicaciones**
