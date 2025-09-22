# Reglas de Desarrollo y Estándares de Codificación

## Estándares de Arquitectura

### 1. Arquitectura de Monorepo
```
sgm-maintenance-system/
├── apps/
│   ├── frontend/          # Next.js App Router
│   └── backend/           # NestJS API
├── packages/
│   ├── shared/            # Tipos y utilidades compartidas
│   ├── ui/                # Componentes de UI reutilizables
│   └── database/          # Esquema Prisma y migraciones
├── tools/
│   ├── eslint-config/     # Configuración ESLint compartida
│   └── typescript-config/ # Configuración TypeScript base
└── docs/                  # Documentación del proyecto
```

### 2. Principios de Diseño

#### Separación de Responsabilidades
- **Frontend**: Solo lógica de presentación y estado de UI
- **Backend**: Solo lógica de negocio y persistencia
- **Shared**: Solo tipos, interfaces y utilidades puras

#### Inversión de Dependencias
- Los módulos de alto nivel no dependen de módulos de bajo nivel
- Ambos dependen de abstracciones (interfaces)
- Las abstracciones no dependen de detalles

#### Principio DRY (Don't Repeat Yourself)
- Reutilizar componentes, hooks y servicios
- Centralizar lógica común en utilidades
- Evitar duplicación de tipos y interfaces

## Estándares de Código

### 1. TypeScript

#### Configuración Estricta
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

#### Tipos Obligatorios
```typescript
// ✅ Correcto - Tipos explícitos
interface TaskCreateRequest {
  address: string;
  details: string;
  providerId: string;
  regionId: string;
  isSiniestro: boolean;
}

// ❌ Incorrecto - Uso de any
const createTask = (data: any) => { ... }
```

#### Enums vs Union Types
```typescript
// ✅ Para estados de tarea - Enum
enum TaskStatus {
  ASIGNADA = 'ASIGNADA',
  PENDIENTE_DE_CERTIFICACION = 'PENDIENTE_DE_CERTIFICACION',
  // ...
}

// ✅ Para variantes de componente - Union Type
type ButtonVariant = 'primary' | 'secondary' | 'danger';
```

### 2. React/Next.js

#### Componentes Funcionales
```typescript
// ✅ Correcto - Componente funcional con TypeScript
interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  className?: string;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onStatusChange,
  className = ''
}) => {
  return (
    <div className={`bg-white rounded-lg shadow p-4 ${className}`}>
      {/* Contenido del componente */}
    </div>
  );
};
```

#### Hooks Personalizados
```typescript
// ✅ Correcto - Hook personalizado para lógica de negocio
export const useTaskActions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateTaskStatus = useCallback(async (
    taskId: string, 
    status: TaskStatus
  ) => {
    setLoading(true);
    setError(null);
    
    try {
      await api.tasks.updateStatus(taskId, status);
      // Actualizar estado local
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  return { updateTaskStatus, loading, error };
};
```

#### Gestión de Estado
```typescript
// ✅ Para estado global - Zustand
interface TaskStore {
  tasks: Task[];
  selectedTask: Task | null;
  loading: boolean;
  fetchTasks: () => Promise<void>;
  selectTask: (task: Task) => void;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  selectedTask: null,
  loading: false,
  
  fetchTasks: async () => {
    set({ loading: true });
    try {
      const tasks = await api.tasks.getAll();
      set({ tasks, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
  
  selectTask: (task) => set({ selectedTask: task }),
}));
```

### 3. NestJS

#### Estructura de Módulos
```typescript
// ✅ Correcto - Módulo bien estructurado
@Module({
  imports: [
    PrismaModule,
    AuthModule,
    AuditLogModule,
  ],
  controllers: [TaskController],
  providers: [
    TaskService,
    TaskLifecycleService,
    TaskValidationService,
  ],
  exports: [TaskService],
})
export class TaskModule {}
```

#### DTOs y Validación
```typescript
// ✅ Correcto - DTO con validaciones
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  address: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  details: string;

  @IsString()
  @IsNotEmpty()
  providerId: string;

  @IsString()
  @IsNotEmpty()
  regionId: string;

  @IsBoolean()
  @IsOptional()
  isSiniestro?: boolean = false;
}
```

#### Servicios con Inyección de Dependencias
```typescript
// ✅ Correcto - Servicio con DI
@Injectable()
export class TaskService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLog: AuditLogService,
    private readonly lifecycle: TaskLifecycleService,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    // Lógica de negocio
  }
}
```

### 4. Prisma

#### Esquema Bien Estructurado
```prisma
// ✅ Correcto - Modelo con relaciones claras
model Task {
  id               String            @id @default(cuid())
  displayId        Int               @unique @default(autoincrement())
  address          String
  details          String
  status           TaskStatus        @default(ASIGNADA)
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt
  
  // Relaciones
  creatorId        String
  creator          User              @relation("CreatedByUser", fields: [creatorId], references: [id])
  providerId       String
  provider         Provider          @relation(fields: [providerId], references: [id])
  regionId         String
  region           Region            @relation(fields: [regionId], references: [id])
  
  // Índices
  @@index([status])
  @@index([createdAt])
  @@index([providerId])
}
```

#### Consultas Optimizadas
```typescript
// ✅ Correcto - Consulta con includes necesarios
const task = await this.prisma.task.findUnique({
  where: { id: taskId },
  include: {
    creator: {
      select: { id: true, name: true, email: true }
    },
    provider: {
      select: { id: true, name: true }
    },
    region: {
      select: { id: true, name: true }
    },
    certificates: {
      where: { isActive: true },
      orderBy: { version: 'desc' }
    }
  }
});
```

## Estándares de Formato y Linting

### 1. Prettier Configuration
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```

### 2. ESLint Rules
```json
{
  "extends": [
    "@typescript-eslint/recommended",
    "next/core-web-vitals"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
    "@typescript-eslint/no-explicit-any": "error",
    "prefer-const": "error",
    "no-var": "error"
  }
}
```

### 3. Estructura de Imports
```typescript
// ✅ Correcto - Orden de imports
// 1. React y librerías externas
import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/router';

// 2. Librerías internas
import { Button } from '@/components/ui/Button';
import { useTaskStore } from '@/stores/taskStore';

// 3. Tipos e interfaces
import type { Task, TaskStatus } from '@/types/task';

// 4. Estilos (si es necesario)
import styles from './TaskCard.module.css';
```

## Estándares de Testing

### 1. Estructura de Tests
```
src/
├── components/
│   ├── TaskCard.tsx
│   └── __tests__/
│       └── TaskCard.test.tsx
├── services/
│   ├── TaskService.ts
│   └── __tests__/
│       └── TaskService.test.ts
```

### 2. Convenciones de Testing
```typescript
// ✅ Correcto - Test bien estructurado
describe('TaskService', () => {
  let service: TaskService;
  let mockPrisma: jest.Mocked<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
    mockPrisma = module.get(PrismaService);
  });

  describe('create', () => {
    it('should create a task successfully', async () => {
      // Arrange
      const createTaskDto = {
        address: 'Test Address',
        details: 'Test Details',
        providerId: 'provider-1',
        regionId: 'region-1',
      };
      const userId = 'user-1';
      const expectedTask = { id: 'task-1', ...createTaskDto };

      mockPrisma.task.create.mockResolvedValue(expectedTask);

      // Act
      const result = await service.create(createTaskDto, userId);

      // Assert
      expect(result).toEqual(expectedTask);
      expect(mockPrisma.task.create).toHaveBeenCalledWith({
        data: {
          ...createTaskDto,
          creatorId: userId,
        },
      });
    });

    it('should throw error when provider is inactive', async () => {
      // Arrange
      const createTaskDto = { /* ... */ };
      mockPrisma.provider.findUnique.mockResolvedValue({
        id: 'provider-1',
        isActive: false,
      });

      // Act & Assert
      await expect(service.create(createTaskDto, 'user-1'))
        .rejects
        .toThrow('Proveedor inactivo');
    });
  });
});
```

## Estándares de Git

### 1. Convención de Commits
```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**Tipos permitidos:**
- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Cambios de formato (no afectan funcionalidad)
- `refactor`: Refactorización de código
- `test`: Añadir o modificar tests
- `chore`: Cambios en herramientas o configuración

**Ejemplos:**
```
feat(task): add task creation endpoint
fix(auth): resolve JWT token expiration issue
docs(api): update API documentation for task endpoints
refactor(ui): extract TaskCard component
test(task): add unit tests for TaskService
```

### 2. Estructura de Branches
```
main                    # Rama principal (producción)
├── develop            # Rama de desarrollo
├── feature/task-creation    # Nueva funcionalidad
├── bugfix/auth-token        # Corrección de bug
├── hotfix/critical-fix      # Fix crítico en producción
└── release/v1.0.0          # Preparación de release
```

### 3. Pull Request Template
```markdown
## Descripción
Breve descripción de los cambios realizados.

## Tipo de Cambio
- [ ] Bug fix
- [ ] Nueva funcionalidad
- [ ] Breaking change
- [ ] Documentación

## Checklist
- [ ] Código sigue los estándares del proyecto
- [ ] Tests añadidos/actualizados
- [ ] Documentación actualizada
- [ ] No hay breaking changes
- [ ] Linting sin errores

## Screenshots (si aplica)
[Incluir capturas de pantalla para cambios de UI]

## Testing
[Describir cómo se probaron los cambios]
```

## Estándares de Performance

### 1. Frontend Performance
```typescript
// ✅ Correcto - Lazy loading de componentes
const TaskModal = lazy(() => import('./TaskModal'));

// ✅ Correcto - Memoización de componentes costosos
export const TaskList = memo(({ tasks, onTaskSelect }) => {
  return (
    <div>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} onSelect={onTaskSelect} />
      ))}
    </div>
  );
});

// ✅ Correcto - Debounce en búsquedas
const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
```

### 2. Backend Performance
```typescript
// ✅ Correcto - Paginación en consultas
async findMany(
  page: number = 1,
  limit: number = 10,
  filters?: TaskFilters
): Promise<PaginatedResult<Task>> {
  const skip = (page - 1) * limit;
  
  const [tasks, total] = await Promise.all([
    this.prisma.task.findMany({
      skip,
      take: limit,
      where: this.buildWhereClause(filters),
      include: this.getTaskIncludes(),
      orderBy: { createdAt: 'desc' },
    }),
    this.prisma.task.count({
      where: this.buildWhereClause(filters),
    }),
  ]);

  return {
    data: tasks,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}
```

## Estándares de Seguridad

### 1. Validación de Entrada
```typescript
// ✅ Correcto - Validación exhaustiva
@IsString()
@IsNotEmpty()
@MaxLength(500)
@Matches(/^[a-zA-Z0-9\s\-.,áéíóúÁÉÍÓÚñÑ]+$/, {
  message: 'La dirección contiene caracteres no válidos'
})
address: string;
```

### 2. Autorización
```typescript
// ✅ Correcto - Verificación de permisos
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermission('task:edit')
@Put(':id')
async updateTask(
  @Param('id') taskId: string,
  @Body() updateTaskDto: UpdateTaskDto,
  @CurrentUser() user: JwtPayload
) {
  // El guard ya verificó los permisos
  return this.taskService.update(taskId, updateTaskDto, user.sub);
}
```

### 3. Sanitización
```typescript
// ✅ Correcto - Sanitización de datos
import DOMPurify from 'isomorphic-dompurify';

const sanitizeInput = (input: string): string => {
  return DOMPurify.sanitize(input.trim());
};
```

---

*Estos estándares deben ser seguidos por todos los desarrolladores del proyecto y revisados en cada Pull Request.*
