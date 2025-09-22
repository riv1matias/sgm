import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TaskLifecycleService } from './task-lifecycle.service';

@Module({
  controllers: [TasksController],
  providers: [TasksService, TaskLifecycleService],
  exports: [TasksService, TaskLifecycleService],
})
export class TasksModule {}
