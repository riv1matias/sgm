// Constantes compartidas entre frontend y backend

// ===========================================
// CONSTANTES DE APLICACIÓN
// ===========================================

export const APP_NAME = 'SGM Maintenance System';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Sistema de Gestión de Tareas de Mantenimiento para Telecomunicaciones';

// ===========================================
// CONSTANTES DE API
// ===========================================

export const API_PREFIX = '/api';
export const API_VERSION = 'v1';

// Endpoints principales
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password'
  },
  USERS: {
    BASE: '/users',
    PROFILE: '/users/profile',
    ROLES: '/users/roles',
    PERMISSIONS: '/users/permissions'
  },
  TASKS: {
    BASE: '/tasks',
    BY_STATUS: '/tasks/status',
    BY_PROVIDER: '/tasks/provider',
    BY_REGION: '/tasks/region',
    ASSIGN_WO: '/tasks/:id/assign-wo',
    CLAIM_WO: '/tasks/:id/claim-wo',
    CANCEL: '/tasks/:id/cancel'
  },
  CERTIFICATES: {
    BASE: '/certificates',
    EMIT: '/certificates/emit',
    APPROVE: '/certificates/:id/approve',
    OBSERVE: '/certificates/:id/observe',
    EDIT: '/certificates/:id/edit'
  },
  PROVIDERS: {
    BASE: '/providers',
    ACTIVATE: '/providers/:id/activate',
    DEACTIVATE: '/providers/:id/deactivate'
  },
  REGIONS: {
    BASE: '/regions'
  },
  CATALOGS: {
    LABOR_CODES: '/catalogs/labor-codes',
    MATERIAL_CODES: '/catalogs/material-codes',
    LABOR_PRICES: '/catalogs/labor-prices'
  },
  AUDIT: {
    LOGS: '/audit/logs',
    EXPORT: '/audit/export'
  },
  FILES: {
    UPLOAD: '/files/upload',
    DOWNLOAD: '/files/:id/download',
    DELETE: '/files/:id/delete'
  }
} as const;

// ===========================================
// CONSTANTES DE AUTENTICACIÓN
// ===========================================

export const JWT_CONFIG = {
  EXPIRES_IN: '1h',
  REFRESH_EXPIRES_IN: '7d',
  ALGORITHM: 'HS256'
} as const;

export const PASSWORD_CONFIG = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBERS: true,
  REQUIRE_SPECIAL_CHARS: true,
  EXPIRY_DAYS: 30
} as const;

// ===========================================
// CONSTANTES DE ARCHIVOS
// ===========================================

export const FILE_CONFIG = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: [
    'pdf',
    'doc',
    'docx',
    'xls',
    'xlsx',
    'jpg',
    'jpeg',
    'png',
    'gif',
    'txt'
  ],
  UPLOAD_PATH: '/uploads',
  TEMP_PATH: '/tmp'
} as const;

// ===========================================
// CONSTANTES DE PAGINACIÓN
// ===========================================

export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  MIN_LIMIT: 1
} as const;

// ===========================================
// CONSTANTES DE ESTADOS DE TAREAS
// ===========================================

export const TASK_STATUS_LABELS = {
  ASIGNADA: 'Asignada',
  ASIGNADA_CON_WO: 'Asignada con WO',
  PENDIENTE_DE_CERTIFICACION: 'Pendiente de Certificación',
  PENDIENTE_AUTORIZACION_SUPERVISOR: 'Pendiente Autorización Supervisor',
  PENDIENTE_APROBACION_ADMINISTRACION: 'Pendiente Aprobación Administración',
  PENDIENTE_AUTORIZACION_GERENTE: 'Pendiente Autorización Gerente',
  PENDIENTE_APROBACION_CERCO: 'Pendiente Aprobación CERCO',
  PASADA_A_PAGO: 'Pasada a Pago',
  OBSERVADA: 'Observada',
  CANCELADA: 'Cancelada'
} as const;

export const TASK_STATUS_COLORS = {
  ASIGNADA: 'blue',
  ASIGNADA_CON_WO: 'indigo',
  PENDIENTE_DE_CERTIFICACION: 'yellow',
  PENDIENTE_AUTORIZACION_SUPERVISOR: 'orange',
  PENDIENTE_APROBACION_ADMINISTRACION: 'purple',
  PENDIENTE_AUTORIZACION_GERENTE: 'pink',
  PENDIENTE_APROBACION_CERCO: 'red',
  PASADA_A_PAGO: 'green',
  OBSERVADA: 'amber',
  CANCELADA: 'gray'
} as const;

// ===========================================
// CONSTANTES DE ROLES
// ===========================================

export const USER_ROLES = {
  SUPERADMINISTRADOR: 'SUPERADMINISTRADOR',
  CREADOR: 'CREADOR',
  PROVEEDOR: 'PROVEEDOR',
  SUPERVISOR: 'SUPERVISOR',
  ADMINISTRACION: 'ADMINISTRACION',
  GERENTE: 'GERENTE',
  CERCO: 'CERCO',
  AUDITORIA: 'AUDITORIA'
} as const;

export const ROLE_LABELS = {
  [USER_ROLES.SUPERADMINISTRADOR]: 'Superadministrador',
  [USER_ROLES.CREADOR]: 'Creador de Tareas',
  [USER_ROLES.PROVEEDOR]: 'Proveedor',
  [USER_ROLES.SUPERVISOR]: 'Supervisor',
  [USER_ROLES.ADMINISTRACION]: 'Administración',
  [USER_ROLES.GERENTE]: 'Gerente',
  [USER_ROLES.CERCO]: 'CERCO',
  [USER_ROLES.AUDITORIA]: 'Auditoría'
} as const;

// ===========================================
// CONSTANTES DE PERMISOS
// ===========================================

export const PERMISSIONS = {
  // Tareas
  TASK_CREATE: 'task:create',
  TASK_READ: 'task:read',
  TASK_UPDATE: 'task:update',
  TASK_DELETE: 'task:delete',
  TASK_ASSIGN_WO: 'task:assign-wo',
  TASK_CLAIM_WO: 'task:claim-wo',
  TASK_CANCEL: 'task:cancel',
  
  // Certificados
  CERTIFICATE_EMIT: 'certificate:emit',
  CERTIFICATE_EDIT: 'certificate:edit',
  CERTIFICATE_APPROVE: 'certificate:approve',
  CERTIFICATE_OBSERVE: 'certificate:observe',
  
  // Usuarios
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
  
  // Proveedores
  PROVIDER_CREATE: 'provider:create',
  PROVIDER_READ: 'provider:read',
  PROVIDER_UPDATE: 'provider:update',
  PROVIDER_DELETE: 'provider:delete',
  
  // Catálogos
  CATALOG_READ: 'catalog:read',
  CATALOG_UPDATE: 'catalog:update',
  
  // Auditoría
  AUDIT_READ: 'audit:read',
  AUDIT_EXPORT: 'audit:export'
} as const;

// ===========================================
// CONSTANTES DE CÁLCULO
// ===========================================

export const CALCULATION_CONFIG = {
  IVA_PERCENTAGE: 0.21, // 21%
  IVA_LABEL: 'IVA (21%)',
  CURRENCY: 'ARS',
  CURRENCY_SYMBOL: '$',
  DECIMAL_PLACES: 2
} as const;

// ===========================================
// CONSTANTES DE VALIDACIÓN
// ===========================================

export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_REGEX: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  WORK_ORDER_REGEX: /^SA-\d{6}$/,
  PHONE_REGEX: /^\+?[\d\s\-\(\)]+$/,
  ADDRESS_MAX_LENGTH: 500,
  DETAILS_MAX_LENGTH: 2000,
  NAME_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 1000
} as const;

// ===========================================
// CONSTANTES DE NOTIFICACIONES
// ===========================================

export const NOTIFICATION_TYPES = {
  TASK_CREATED: 'task:created',
  TASK_ASSIGNED: 'task:assigned',
  TASK_STATUS_CHANGED: 'task:status_changed',
  CERTIFICATE_EMITTED: 'certificate:emitted',
  CERTIFICATE_APPROVED: 'certificate:approved',
  CERTIFICATE_OBSERVED: 'certificate:observed',
  USER_CREATED: 'user:created',
  PASSWORD_EXPIRED: 'password:expired'
} as const;

// ===========================================
// CONSTANTES DE ERRORES
// ===========================================

export const ERROR_CODES = {
  // Autenticación
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  TOKEN_INVALID: 'TOKEN_INVALID',
  PASSWORD_EXPIRED: 'PASSWORD_EXPIRED',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED',
  
  // Autorización
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',
  ACCESS_DENIED: 'ACCESS_DENIED',
  
  // Validación
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_INPUT: 'INVALID_INPUT',
  MISSING_REQUIRED_FIELD: 'MISSING_REQUIRED_FIELD',
  
  // Recursos
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  RESOURCE_ALREADY_EXISTS: 'RESOURCE_ALREADY_EXISTS',
  RESOURCE_CONFLICT: 'RESOURCE_CONFLICT',
  
  // Archivos
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
  FILE_UPLOAD_FAILED: 'FILE_UPLOAD_FAILED',
  
  // Base de datos
  DATABASE_ERROR: 'DATABASE_ERROR',
  CONSTRAINT_VIOLATION: 'CONSTRAINT_VIOLATION',
  
  // Sistema
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED'
} as const;

// ===========================================
// CONSTANTES DE CONFIGURACIÓN
// ===========================================

export const CONFIG_KEYS = {
  DATABASE_URL: 'DATABASE_URL',
  JWT_SECRET: 'JWT_SECRET',
  JWT_EXPIRES_IN: 'JWT_EXPIRES_IN',
  NODE_ENV: 'NODE_ENV',
  PORT: 'PORT',
  CORS_ORIGIN: 'CORS_ORIGIN',
  MAX_FILE_SIZE: 'MAX_FILE_SIZE',
  ALLOWED_FILE_TYPES: 'ALLOWED_FILE_TYPES'
} as const;

// ===========================================
// CONSTANTES DE DESARROLLO
// ===========================================

export const DEV_CONFIG = {
  HOT_RELOAD: true,
  DEBUG_MODE: true,
  VERBOSE_LOGGING: true,
  MOCK_DATA: false
} as const;

// ===========================================
// CONSTANTES DE PRODUCCIÓN
// ===========================================

export const PROD_CONFIG = {
  HOT_RELOAD: false,
  DEBUG_MODE: false,
  VERBOSE_LOGGING: false,
  MOCK_DATA: false,
  ENABLE_ANALYTICS: true,
  ENABLE_ERROR_TRACKING: true
} as const;
