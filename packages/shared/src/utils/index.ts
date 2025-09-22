// Utilidades compartidas entre frontend y backend

// ===========================================
// UTILIDADES DE FECHAS
// ===========================================

/**
 * Formatea una fecha para mostrar en la UI
 */
export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Formatea una fecha solo con la fecha (sin hora)
 */
export const formatDateOnly = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

/**
 * Calcula la diferencia en días entre dos fechas
 */
export const daysDifference = (date1: Date | string, date2: Date | string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Verifica si una fecha está dentro del rango especificado
 */
export const isDateInRange = (
  date: Date | string,
  startDate: Date | string,
  endDate: Date | string
): boolean => {
  const d = new Date(date);
  const start = new Date(startDate);
  const end = new Date(endDate);
  return d >= start && d <= end;
};

// ===========================================
// UTILIDADES DE VALIDACIÓN
// ===========================================

/**
 * Valida si un email tiene formato válido
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida si una contraseña cumple con los requisitos de complejidad
 */
export const isValidPassword = (password: string): boolean => {
  // Al menos 8 caracteres, 1 mayúscula, 1 minúscula, 1 número, 1 carácter especial
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Valida si un número de Work Order tiene el formato correcto
 */
export const isValidWorkOrderNumber = (woNumber: string): boolean => {
  const woRegex = /^SA-\d{6}$/;
  return woRegex.test(woNumber);
};

/**
 * Sanitiza una cadena de texto removiendo caracteres peligrosos
 */
export const sanitizeString = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remover < y >
    .replace(/javascript:/gi, '') // Remover javascript:
    .replace(/on\w+=/gi, ''); // Remover event handlers
};

// ===========================================
// UTILIDADES DE FORMATEO
// ===========================================

/**
 * Formatea un número como moneda argentina
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2
  }).format(amount);
};

/**
 * Formatea un número con separadores de miles
 */
export const formatNumber = (number: number): string => {
  return new Intl.NumberFormat('es-AR').format(number);
};

/**
 * Formatea un porcentaje
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * Trunca un texto a una longitud específica
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// ===========================================
// UTILIDADES DE ARRAYS Y OBJETOS
// ===========================================

/**
 * Agrupa un array de objetos por una propiedad específica
 */
export const groupBy = <T, K extends keyof T>(
  array: T[],
  key: K
): Record<string, T[]> => {
  return array.reduce((groups, item) => {
    const group = String(item[key]);
    groups[group] = groups[group] || [];
    groups[group].push(item);
    return groups;
  }, {} as Record<string, T[]>);
};

/**
 * Ordena un array de objetos por una propiedad específica
 */
export const sortBy = <T>(
  array: T[],
  key: keyof T,
  direction: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    
    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};

/**
 * Remueve duplicados de un array basado en una propiedad
 */
export const uniqueBy = <T, K extends keyof T>(
  array: T[],
  key: K
): T[] => {
  const seen = new Set();
  return array.filter(item => {
    const value = item[key];
    if (seen.has(value)) {
      return false;
    }
    seen.add(value);
    return true;
  });
};

/**
 * Combina dos objetos de forma inmutable
 */
export const mergeObjects = <T extends Record<string, any>>(
  obj1: T,
  obj2: Partial<T>
): T => {
  return { ...obj1, ...obj2 };
};

// ===========================================
// UTILIDADES DE ESTADO DE TAREAS
// ===========================================

/**
 * Obtiene el siguiente estado válido para una transición
 */
export const getNextValidStates = (currentState: string): string[] => {
  const stateTransitions: Record<string, string[]> = {
    ASIGNADA: ['ASIGNADA_CON_WO', 'CANCELADA'],
    ASIGNADA_CON_WO: ['PENDIENTE_DE_CERTIFICACION'],
    PENDIENTE_DE_CERTIFICACION: [
      'PENDIENTE_AUTORIZACION_SUPERVISOR',
      'PENDIENTE_APROBACION_ADMINISTRACION',
      'OBSERVADA'
    ],
    PENDIENTE_AUTORIZACION_SUPERVISOR: [
      'PENDIENTE_APROBACION_ADMINISTRACION',
      'PENDIENTE_DE_CERTIFICACION'
    ],
    PENDIENTE_APROBACION_ADMINISTRACION: [
      'PENDIENTE_AUTORIZACION_GERENTE',
      'PENDIENTE_APROBACION_CERCO',
      'PENDIENTE_DE_CERTIFICACION'
    ],
    PENDIENTE_AUTORIZACION_GERENTE: [
      'PENDIENTE_APROBACION_CERCO',
      'PENDIENTE_APROBACION_ADMINISTRACION'
    ],
    PENDIENTE_APROBACION_CERCO: [
      'PASADA_A_PAGO',
      'PENDIENTE_APROBACION_ADMINISTRACION'
    ],
    OBSERVADA: ['PENDIENTE_DE_CERTIFICACION', 'CANCELADA'],
    CANCELADA: [],
    PASADA_A_PAGO: []
  };

  return stateTransitions[currentState] || [];
};

/**
 * Verifica si una transición de estado es válida
 */
export const isValidStateTransition = (
  fromState: string,
  toState: string
): boolean => {
  const validStates = getNextValidStates(fromState);
  return validStates.includes(toState);
};

/**
 * Obtiene el color asociado a un estado de tarea
 */
export const getTaskStatusColor = (status: string): string => {
  const statusColors: Record<string, string> = {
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
  };

  return statusColors[status] || 'gray';
};

// ===========================================
// UTILIDADES DE CÁLCULO
// ===========================================

/**
 * Calcula el IVA (21%) sobre un monto
 */
export const calculateIVA = (amount: number): number => {
  return amount * 0.21;
};

/**
 * Calcula el total con IVA incluido
 */
export const calculateTotalWithIVA = (amount: number): number => {
  return amount + calculateIVA(amount);
};

/**
 * Calcula el monto base a partir del total con IVA
 */
export const calculateBaseFromTotal = (totalWithIVA: number): number => {
  return totalWithIVA / 1.21;
};

/**
 * Redondea un número a 2 decimales
 */
export const roundToTwoDecimals = (number: number): number => {
  return Math.round(number * 100) / 100;
};

// ===========================================
// UTILIDADES DE ERRORES
// ===========================================

/**
 * Extrae un mensaje de error legible de una excepción
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Error desconocido';
};

/**
 * Crea un objeto de error estandarizado
 */
export const createError = (message: string, code?: string, details?: any) => {
  return {
    message,
    code: code || 'UNKNOWN_ERROR',
    details,
    timestamp: new Date().toISOString()
  };
};

// ===========================================
// UTILIDADES DE ARCHIVOS
// ===========================================

/**
 * Obtiene la extensión de un archivo
 */
export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop()?.toLowerCase() || '';
};

/**
 * Valida si un tipo de archivo está permitido
 */
export const isAllowedFileType = (
  filename: string,
  allowedTypes: string[]
): boolean => {
  const extension = getFileExtension(filename);
  return allowedTypes.includes(extension);
};

/**
 * Formatea el tamaño de un archivo en bytes a formato legible
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Genera un nombre de archivo único
 */
export const generateUniqueFilename = (
  originalName: string,
  prefix?: string
): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  const extension = getFileExtension(originalName);
  const baseName = originalName.replace(/\.[^/.]+$/, '');
  
  return `${prefix || ''}${baseName}_${timestamp}_${random}.${extension}`;
};
