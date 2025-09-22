import { PrismaClient } from '../src/generated/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear roles
  const roles = await Promise.all([
    prisma.role.upsert({
      where: { name: 'SUPERADMINISTRADOR' },
      update: {},
      create: {
        name: 'SUPERADMINISTRADOR',
        description: 'Acceso total al sistema'
      }
    }),
    prisma.role.upsert({
      where: { name: 'CREADOR' },
      update: {},
      create: {
        name: 'CREADOR',
        description: 'Creador de tareas de mantenimiento'
      }
    }),
    prisma.role.upsert({
      where: { name: 'PROVEEDOR' },
      update: {},
      create: {
        name: 'PROVEEDOR',
        description: 'Proveedor de servicios de mantenimiento'
      }
    }),
    prisma.role.upsert({
      where: { name: 'SUPERVISOR' },
      update: {},
      create: {
        name: 'SUPERVISOR',
        description: 'Supervisor de tareas'
      }
    }),
    prisma.role.upsert({
      where: { name: 'ADMINISTRACION' },
      update: {},
      create: {
        name: 'ADMINISTRACION',
        description: 'Personal de administración'
      }
    }),
    prisma.role.upsert({
      where: { name: 'GERENTE' },
      update: {},
      create: {
        name: 'GERENTE',
        description: 'Gerente de área'
      }
    }),
    prisma.role.upsert({
      where: { name: 'CERCO' },
      update: {},
      create: {
        name: 'CERCO',
        description: 'Personal de CERCO'
      }
    }),
    prisma.role.upsert({
      where: { name: 'AUDITORIA' },
      update: {},
      create: {
        name: 'AUDITORIA',
        description: 'Auditor del sistema'
      }
    })
  ]);

  console.log('✅ Roles creados:', roles.length);

  // Crear permisos
  const permissions = await Promise.all([
    // Permisos de tareas
    prisma.permission.upsert({
      where: { action: 'task:create' },
      update: {},
      create: { action: 'task:create', description: 'Crear tareas' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:read' },
      update: {},
      create: { action: 'task:read', description: 'Leer tareas' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:update' },
      update: {},
      create: { action: 'task:update', description: 'Actualizar tareas' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:delete' },
      update: {},
      create: { action: 'task:delete', description: 'Eliminar tareas' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:assign-wo' },
      update: {},
      create: { action: 'task:assign-wo', description: 'Asignar Work Order' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:claim-wo' },
      update: {},
      create: { action: 'task:claim-wo', description: 'Reclamar Work Order' }
    }),
    prisma.permission.upsert({
      where: { action: 'task:cancel' },
      update: {},
      create: { action: 'task:cancel', description: 'Cancelar tareas' }
    }),

    // Permisos de certificados
    prisma.permission.upsert({
      where: { action: 'certificate:emit' },
      update: {},
      create: { action: 'certificate:emit', description: 'Emitir certificados' }
    }),
    prisma.permission.upsert({
      where: { action: 'certificate:edit' },
      update: {},
      create: { action: 'certificate:edit', description: 'Editar certificados' }
    }),
    prisma.permission.upsert({
      where: { action: 'certificate:approve' },
      update: {},
      create: { action: 'certificate:approve', description: 'Aprobar certificados' }
    }),
    prisma.permission.upsert({
      where: { action: 'certificate:observe' },
      update: {},
      create: { action: 'certificate:observe', description: 'Observar certificados' }
    }),

    // Permisos de usuarios
    prisma.permission.upsert({
      where: { action: 'user:create' },
      update: {},
      create: { action: 'user:create', description: 'Crear usuarios' }
    }),
    prisma.permission.upsert({
      where: { action: 'user:read' },
      update: {},
      create: { action: 'user:read', description: 'Leer usuarios' }
    }),
    prisma.permission.upsert({
      where: { action: 'user:update' },
      update: {},
      create: { action: 'user:update', description: 'Actualizar usuarios' }
    }),
    prisma.permission.upsert({
      where: { action: 'user:delete' },
      update: {},
      create: { action: 'user:delete', description: 'Eliminar usuarios' }
    }),

    // Permisos de proveedores
    prisma.permission.upsert({
      where: { action: 'provider:create' },
      update: {},
      create: { action: 'provider:create', description: 'Crear proveedores' }
    }),
    prisma.permission.upsert({
      where: { action: 'provider:read' },
      update: {},
      create: { action: 'provider:read', description: 'Leer proveedores' }
    }),
    prisma.permission.upsert({
      where: { action: 'provider:update' },
      update: {},
      create: { action: 'provider:update', description: 'Actualizar proveedores' }
    }),
    prisma.permission.upsert({
      where: { action: 'provider:delete' },
      update: {},
      create: { action: 'provider:delete', description: 'Eliminar proveedores' }
    }),

    // Permisos de catálogos
    prisma.permission.upsert({
      where: { action: 'catalog:read' },
      update: {},
      create: { action: 'catalog:read', description: 'Leer catálogos' }
    }),
    prisma.permission.upsert({
      where: { action: 'catalog:update' },
      update: {},
      create: { action: 'catalog:update', description: 'Actualizar catálogos' }
    }),

    // Permisos de auditoría
    prisma.permission.upsert({
      where: { action: 'audit:read' },
      update: {},
      create: { action: 'audit:read', description: 'Leer auditoría' }
    }),
    prisma.permission.upsert({
      where: { action: 'audit:export' },
      update: {},
      create: { action: 'audit:export', description: 'Exportar auditoría' }
    })
  ]);

  console.log('✅ Permisos creados:', permissions.length);

  // Asignar permisos a roles
  const superAdminRole = roles.find((r: any) => r.name === 'SUPERADMINISTRADOR');
  if (superAdminRole) {
    await prisma.role.update({
      where: { id: superAdminRole.id },
      data: {
        permissions: {
          connect: permissions.map((p: any) => ({ id: p.id }))
        }
      }
    });
  }

  // Crear regiones
  const regions = await Promise.all([
    prisma.region.upsert({
      where: { name: 'GBA Sur' },
      update: {},
      create: { name: 'GBA Sur' }
    }),
    prisma.region.upsert({
      where: { name: 'GBA Norte' },
      update: {},
      create: { name: 'GBA Norte' }
    }),
    prisma.region.upsert({
      where: { name: 'CABA Norte' },
      update: {},
      create: { name: 'CABA Norte' }
    }),
    prisma.region.upsert({
      where: { name: 'CABA Sur' },
      update: {},
      create: { name: 'CABA Sur' }
    }),
    prisma.region.upsert({
      where: { name: 'Interior' },
      update: {},
      create: { name: 'Interior' }
    })
  ]);

  console.log('✅ Regiones creadas:', regions.length);

  // Crear proveedores
  const providers = await Promise.all([
    prisma.provider.upsert({
      where: { name: 'Proveedor A' },
      update: {},
      create: {
        name: 'Proveedor A',
        center: 'Centro Principal',
        storage: 'Almacén Central'
      }
    }),
    prisma.provider.upsert({
      where: { name: 'Proveedor B' },
      update: {},
      create: {
        name: 'Proveedor B',
        center: 'Centro Secundario',
        storage: 'Almacén Norte'
      }
    }),
    prisma.provider.upsert({
      where: { name: 'Proveedor C' },
      update: {},
      create: {
        name: 'Proveedor C',
        center: 'Centro Sur',
        storage: 'Almacén Sur'
      }
    })
  ]);

  console.log('✅ Proveedores creados:', providers.length);

  // Crear códigos de mano de obra
  const laborCodes = await Promise.all([
    prisma.laborCode.upsert({
      where: { code: 'MO001' },
      update: {},
      create: {
        code: 'MO001',
        description: 'Instalación de cableado básico',
        unit: 'HH',
        requiresSupervisorAuth: false,
        requiresManagerAuth: false
      }
    }),
    prisma.laborCode.upsert({
      where: { code: 'MO002' },
      update: {},
      create: {
        code: 'MO002',
        description: 'Reparación de infraestructura',
        unit: 'HH',
        requiresSupervisorAuth: true,
        requiresManagerAuth: false
      }
    }),
    prisma.laborCode.upsert({
      where: { code: 'MO003' },
      update: {},
      create: {
        code: 'MO003',
        description: 'Mantenimiento especializado',
        unit: 'HH',
        requiresSupervisorAuth: true,
        requiresManagerAuth: true
      }
    })
  ]);

  console.log('✅ Códigos de mano de obra creados:', laborCodes.length);

  // Crear precios de mano de obra
  for (const laborCode of laborCodes) {
    await prisma.laborCodePrice.create({
      data: {
        laborCodeId: laborCode.id,
        price: Math.random() * 1000 + 500, // Precio aleatorio entre 500 y 1500
        validFrom: new Date('2024-01-01')
      }
    });
  }

  console.log('✅ Precios de mano de obra creados');

  // Crear códigos de materiales
  const materialCodes = await Promise.all([
    prisma.materialCode.upsert({
      where: { code: 'MAT001' },
      update: {},
      create: {
        code: 'MAT001',
        description: 'Cable coaxial RG-6',
        unit: 'Metros'
      }
    }),
    prisma.materialCode.upsert({
      where: { code: 'MAT002' },
      update: {},
      create: {
        code: 'MAT002',
        description: 'Conectores F',
        unit: 'Unidades'
      }
    }),
    prisma.materialCode.upsert({
      where: { code: 'MAT003' },
      update: {},
      create: {
        code: 'MAT003',
        description: 'Cinta aislante',
        unit: 'Metros'
      }
    })
  ]);

  console.log('✅ Códigos de materiales creados:', materialCodes.length);

  // Crear usuario superadministrador
  const hashedPassword = await hash('Admin123!', 12);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@sgm.com' },
    update: {},
    create: {
      email: 'admin@sgm.com',
      name: 'Super Administrador',
      passwordHash: hashedPassword,
      roleId: superAdminRole!.id,
      forcePasswordChange: false,
      passwordLastChangedAt: new Date()
    }
  });

  console.log('✅ Usuario superadministrador creado:', superAdmin.email);

  // Crear usuarios de prueba
  const testUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'creador@sgm.com' },
      update: {},
      create: {
        email: 'creador@sgm.com',
        name: 'Usuario Creador',
        passwordHash: await hash('Creador123!', 12),
        roleId: roles.find((r: any) => r.name === 'CREADOR')!.id,
        regions: {
          connect: regions.slice(0, 2).map((r: any) => ({ id: r.id }))
        }
      }
    }),
    prisma.user.upsert({
      where: { email: 'proveedor@sgm.com' },
      update: {},
      create: {
        email: 'proveedor@sgm.com',
        name: 'Usuario Proveedor',
        passwordHash: await hash('Proveedor123!', 12),
        roleId: roles.find((r: any) => r.name === 'PROVEEDOR')!.id
      }
    }),
    prisma.user.upsert({
      where: { email: 'supervisor@sgm.com' },
      update: {},
      create: {
        email: 'supervisor@sgm.com',
        name: 'Usuario Supervisor',
        passwordHash: await hash('Supervisor123!', 12),
        roleId: roles.find((r: any) => r.name === 'SUPERVISOR')!.id
      }
    })
  ]);

  console.log('✅ Usuarios de prueba creados:', testUsers.length);

  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
