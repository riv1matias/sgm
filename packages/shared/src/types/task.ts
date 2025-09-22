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
  CANCELADA = 'CANCELADA',
}

export interface CreateTaskRequest {
  address: string;
  details: string;
  providerId: string;
  regionId: string;
  isSiniestro?: boolean;
  siniestroOrder?: string;
  ebos?: string;
}

export interface TaskResponse {
  id: string;
  displayId: number;
  address: string;
  details: string;
  isSiniestro: boolean;
  siniestroOrder?: string;
  ebos?: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  creator: {
    id: string;
    name: string;
    email: string;
  };
  provider: {
    id: string;
    name: string;
    center?: string;
    storage?: string;
  };
  region: {
    id: string;
    name: string;
  };
  workOrder?: {
    id: string;
    woNumber: string;
  };
}
