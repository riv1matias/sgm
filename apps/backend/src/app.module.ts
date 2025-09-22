import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ThrottlerModule } from '@nestjs/throttler';

import { DatabaseModule } from './modules/database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { CertificatesModule } from './modules/certificates/certificates.module';
import { ProvidersModule } from './modules/providers/providers.module';
import { CatalogsModule } from './modules/catalogs/catalogs.module';
import { AuditModule } from './modules/audit/audit.module';
import { FilesModule } from './modules/files/files.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    // Configuración global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Event emitter para notificaciones
    EventEmitterModule.forRoot(),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minuto
        limit: 100, // 100 requests por minuto
      },
    ]),

    // Módulos de la aplicación
    DatabaseModule,
    AuthModule,
    UsersModule,
    TasksModule,
    CertificatesModule,
    ProvidersModule,
    CatalogsModule,
    AuditModule,
    FilesModule,
    HealthModule,
  ],
})
export class AppModule {}
