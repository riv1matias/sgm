import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { TaskStatus } from '@sgm/shared';

@Injectable()
export class TaskLifecycleService {
  constructor(private readonly prisma: PrismaService) {}

  async changeTaskStatus(
    taskId: string,
    newStatus: TaskStatus,
    actorId: string,
    notes?: string,
  ) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new BadRequestException('Tarea no encontrada');
    }

    // Validar transición de estado
    if (!this.isValidStateTransition(task.status, newStatus)) {
      throw new BadRequestException(
        `Transición inválida de ${task.status} a ${newStatus}`,
      );
    }

    // Actualizar estado de la tarea
    const updatedTask = await this.prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus },
    });

    // Registrar en el historial
    await this.prisma.taskStateHistory.create({
      data: {
        taskId,
        fromState: task.status,
        toState: newStatus,
        actorId,
        notes,
      },
    });

    return updatedTask;
  }

  private isValidStateTransition(fromState: TaskStatus, toState: TaskStatus): boolean {
    const validTransitions: Record<TaskStatus, TaskStatus[]> = {
      [TaskStatus.ASIGNADA]: [TaskStatus.ASIGNADA_CON_WO, TaskStatus.CANCELADA],
      [TaskStatus.ASIGNADA_CON_WO]: [TaskStatus.PENDIENTE_DE_CERTIFICACION],
      [TaskStatus.PENDIENTE_DE_CERTIFICACION]: [
        TaskStatus.PENDIENTE_AUTORIZACION_SUPERVISOR,
        TaskStatus.PENDIENTE_APROBACION_ADMINISTRACION,
        TaskStatus.OBSERVADA,
      ],
      [TaskStatus.PENDIENTE_AUTORIZACION_SUPERVISOR]: [
        TaskStatus.PENDIENTE_APROBACION_ADMINISTRACION,
        TaskStatus.PENDIENTE_DE_CERTIFICACION,
      ],
      [TaskStatus.PENDIENTE_APROBACION_ADMINISTRACION]: [
        TaskStatus.PENDIENTE_AUTORIZACION_GERENTE,
        TaskStatus.PENDIENTE_APROBACION_CERCO,
        TaskStatus.PENDIENTE_DE_CERTIFICACION,
      ],
      [TaskStatus.PENDIENTE_AUTORIZACION_GERENTE]: [
        TaskStatus.PENDIENTE_APROBACION_CERCO,
        TaskStatus.PENDIENTE_APROBACION_ADMINISTRACION,
      ],
      [TaskStatus.PENDIENTE_APROBACION_CERCO]: [
        TaskStatus.PASADA_A_PAGO,
        TaskStatus.PENDIENTE_APROBACION_ADMINISTRACION,
      ],
      [TaskStatus.OBSERVADA]: [TaskStatus.PENDIENTE_DE_CERTIFICACION, TaskStatus.CANCELADA],
      [TaskStatus.CANCELADA]: [],
      [TaskStatus.PASADA_A_PAGO]: [],
    };

    return validTransitions[fromState]?.includes(toState) || false;
  }
}
