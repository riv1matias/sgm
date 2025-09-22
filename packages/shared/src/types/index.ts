// Tipos compartidos entre frontend y backend

// ===========================================
// TIPOS DE AUTENTICACIÓN
// ===========================================

export interface User {
  id: string;
  email: string;
  name: string;
  isActive: boolean;
  forcePasswordChange: boolean;
  passwordLastChangedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  roleId: string;
  role: Role;
  regions: Region[];
  supervisorId?: string;
  supervisor?: User;
  subordinates: User[];
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  users: User[];
  permissions: Permission[];
}

export interface Permission {
  id: string;
  action: string;
  description?: string;
  roles: Role[];
}

export interface JwtPayload {
  sub: string;        // User ID
  email: string;
  role: string;
  regions: string[];  // Regiones asignadas
  iat: number;
  exp: number;
}

// ===========================================
// TIPOS DE TAREAS
// ===========================================

export enum TaskStatus {
  ASIGNADA = 'ASIGNADA',
  ASIGNADA_CON_WO = 'ASIGNADA_CON_WO',
  PENDIENTE_DE_CERTIFICACION = 'PENDIENTE_DE_CERTIFICACION',
  PENDIENTE_AUTORIZACION_SUPERVISOR = 'PENDIENTE_AUTORIZACION_SUPERVISOR',
  PENDIENTE_APROBACION_ADMINISTRACION = 'PENDIENTE_APROBACION_ADMINISTRACION',
  PENDIENTE_AUTORIZACION_GERENTE = 'PENDIENTE_AUTORIZACION_GERENTE',
  PENDIENTE_APROBACION_CERCO = 'PENDIENTE_APROBACION_CERCO',
  PASADA_A_PAGO = 'PASADA_A_PAGO',
  OBSERVADA = 'OBSERVADA',
  CANCELADA = 'CANCELADA'
}

export interface Task {
  id: string;
  displayId: number;
  address: string;
  details: string;
  isSiniestro: boolean;
  siniestroOrder?: string;
  ebos?: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  creatorId: string;
  creator: User;
  providerId: string;
  provider: Provider;
  regionId: string;
  region: Region;
  workOrder?: WorkOrder;
  certificates: Certificate[];
  stateHistory: TaskStateHistory[];
  attachments: FileAttachment[];
  auditLogs: AuditLog[];
}

export interface WorkOrder {
  id: string;
  woNumber: string; // Formato "SA-000000"
  taskId: string;
  task: Task;
  createdAt: Date;
  updatedAt: Date;
}

export interface Provider {
  id: string;
  name: string;
  center?: string;
  storage?: string;
  isActive: boolean;
  tasks: Task[];
}

export interface Region {
  id: string;
  name: string; // "GBA Sur", "CABA Norte", etc.
  tasks: Task[];
  users: User[];
}

// ===========================================
// TIPOS DE CERTIFICADOS
// ===========================================

export interface Certificate {
  id: string;
  version: number;
  isActive: boolean;
  totalCost: number;
  iva: number;
  grandTotal: number;
  createdAt: Date;
  updatedAt: Date;
  taskId: string;
  task: Task;
  previousVersionId?: string;
  previousVersion?: Certificate;
  nextVersion?: Certificate;
  certifiedLabor: CertifiedLabor[];
  usedMaterials: UsedMaterial[];
  recoveredMaterials: RecoveredMaterial[];
  attachments: FileAttachment[];
}

export interface CertifiedLabor {
  id: string;
  quantity: number;
  certificateId: string;
  certificate: Certificate;
  laborCodeId: string;
  laborCode: LaborCode;
}

export interface UsedMaterial {
  id: string;
  quantity: number;
  certificateId: string;
  certificate: Certificate;
  materialCodeId: string;
  materialCode: MaterialCode;
}

export interface RecoveredMaterial {
  id: string;
  quantity: number;
  certificateId: string;
  certificate: Certificate;
  materialCodeId: string;
  materialCode: MaterialCode;
}

// ===========================================
// TIPOS DE CATÁLOGOS
// ===========================================

export interface LaborCode {
  id: string;
  code: string;
  description: string;
  unit: string; // "HH", "Jornada", etc.
  requiresSupervisorAuth: boolean;
  requiresManagerAuth: boolean;
  certifiedItems: CertifiedLabor[];
  prices: LaborCodePrice[];
}

export interface LaborCodePrice {
  id: string;
  price: number;
  validFrom: Date;
  createdAt: Date;
  laborCodeId: string;
  laborCode: LaborCode;
}

export interface MaterialCode {
  id: string;
  code: string;
  description: string;
  unit: string; // "Metros", "Unidades", etc.
  usedItems: UsedMaterial[];
  recoveredItems: RecoveredMaterial[];
}

// ===========================================
// TIPOS DE AUDITORÍA Y SOPORTE
// ===========================================

export interface AuditLog {
  id: string;
  timestamp: Date;
  action: string;
  details?: any;
  userId: string;
  user: User;
  taskId?: string;
  task?: Task;
}

export interface TaskStateHistory {
  id: string;
  timestamp: Date;
  fromState: TaskStatus;
  toState: TaskStatus;
  notes?: string;
  taskId: string;
  task: Task;
  actorId: string;
}

export interface FileAttachment {
  id: string;
  fileName: string;
  fileUrl: string; // URL a S3 o similar
  fileType: string;
  uploadedAt: Date;
  tasks: Task[];
  certificates: Certificate[];
}

// ===========================================
// TIPOS DE API
// ===========================================

export interface ApiResponse<T> {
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

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ===========================================
// TIPOS DE DTOs
// ===========================================

export interface CreateTaskDto {
  address: string;
  details: string;
  providerId: string;
  regionId: string;
  isSiniestro?: boolean;
  siniestroOrder?: string;
  ebos?: string;
}

export interface UpdateTaskDto {
  address?: string;
  details?: string;
  providerId?: string;
  regionId?: string;
  isSiniestro?: boolean;
  siniestroOrder?: string;
  ebos?: string;
}

export interface CreateCertificateDto {
  certifiedLabor: {
    laborCodeId: string;
    quantity: number;
  }[];
  usedMaterials: {
    materialCodeId: string;
    quantity: number;
  }[];
  recoveredMaterials: {
    materialCodeId: string;
    quantity: number;
  }[];
}

export interface TaskFilters {
  status?: TaskStatus[];
  providerId?: string;
  regionId?: string;
  creatorId?: string;
  isSiniestro?: boolean;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

// ===========================================
// TIPOS DE PERMISOS
// ===========================================

export interface PermissionMatrix {
  role: string;
  action: string;
  resourceType: string;
  conditions: {
    taskStatus?: TaskStatus[];
    userRegions?: string[];
    resourceOwner?: boolean;
  };
}

export type TaskAction = 
  | 'task:create'
  | 'task:read'
  | 'task:update'
  | 'task:delete'
  | 'task:assign-wo'
  | 'task:claim-wo'
  | 'task:cancel'
  | 'certificate:emit'
  | 'certificate:edit'
  | 'certificate:approve'
  | 'certificate:observe';

export type UserRole = 
  | 'SUPERADMINISTRADOR'
  | 'CREADOR'
  | 'PROVEEDOR'
  | 'SUPERVISOR'
  | 'ADMINISTRACION'
  | 'GERENTE'
  | 'CERCO'
  | 'AUDITORIA';
