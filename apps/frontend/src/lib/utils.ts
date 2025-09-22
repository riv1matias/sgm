import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina clases de Tailwind CSS de forma segura
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formatea una fecha para mostrar en la UI
 */
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Formatea un número como moneda argentina
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Obtiene el color de estado para una tarea
 */
export function getTaskStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    ASIGNADA: 'status-assigned',
    ASIGNADA_CON_WO: 'status-assigned-wo',
    PENDIENTE_DE_CERTIFICACION: 'status-pending-cert',
    PENDIENTE_AUTORIZACION_SUPERVISOR: 'status-pending-supervisor',
    PENDIENTE_APROBACION_ADMINISTRACION: 'status-pending-admin',
    PENDIENTE_AUTORIZACION_GERENTE: 'status-pending-manager',
    PENDIENTE_APROBACION_CERCO: 'status-pending-cerco',
    PASADA_A_PAGO: 'status-passed-payment',
    OBSERVADA: 'status-observed',
    CANCELADA: 'status-cancelled',
  };

  return statusColors[status] || 'status-cancelled';
}

/**
 * Obtiene el texto legible para un estado de tarea
 */
export function getTaskStatusLabel(status: string): string {
  const statusLabels: Record<string, string> = {
    ASIGNADA: 'Asignada',
    ASIGNADA_CON_WO: 'Asignada con WO',
    PENDIENTE_DE_CERTIFICACION: 'Pendiente de Certificación',
    PENDIENTE_AUTORIZACION_SUPERVISOR: 'Pendiente Autorización Supervisor',
    PENDIENTE_APROBACION_ADMINISTRACION: 'Pendiente Aprobación Administración',
    PENDIENTE_AUTORIZACION_GERENTE: 'Pendiente Autorización Gerente',
    PENDIENTE_APROBACION_CERCO: 'Pendiente Aprobación CERCO',
    PASADA_A_PAGO: 'Pasada a Pago',
    OBSERVADA: 'Observada',
    CANCELADA: 'Cancelada',
  };

  return statusLabels[status] || status;
}

/**
 * Debounce function para optimizar búsquedas
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Genera un ID único
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Valida si un email tiene formato válido
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Trunca un texto a una longitud específica
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Capitaliza la primera letra de una cadena
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Convierte un objeto a query string
 */
export function objectToQueryString(obj: Record<string, any>): string {
  const params = new URLSearchParams();
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  });
  
  return params.toString();
}
