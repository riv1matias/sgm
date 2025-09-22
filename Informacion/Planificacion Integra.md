
Plan de Desarrollo Integral: Sistema de Gestión de Tareas de Mantenimiento


Fase 1: Inicialización del Proyecto y Diseño Arquitectónico

Objetivo: Establecer la base técnica y operativa del proyecto. Las decisiones tomadas en esta fase son críticas, ya que influirán en todo el ciclo de vida del desarrollo. Se configurará el entorno de desarrollo, se definirá la arquitectura central y se crearán las directrices esenciales para la guía de la Inteligencia Artificial.

1.1. Configuración del Entorno y Herramientas

Esta sección detalla la configuración de un entorno de desarrollo consistente y reproducible, un factor crucial para la colaboración del equipo y un despliegue sin fisuras.

Microtarea 1.1.1: Confirmación del Stack Tecnológico

Se confirma formalmente el stack tecnológico principal, seleccionado por su robustez, escalabilidad y el uso unificado de TypeScript en todo el proyecto, lo que mejora la mantenibilidad y reduce errores entre cliente y servidor.1
●	Frontend: React con el framework Next.js y TypeScript.
●	Backend: NestJS sobre el entorno de ejecución Node.js, utilizando TypeScript.
●	Base de Datos: PostgreSQL, un motor de base de datos relacional de código abierto avanzado.
●	ORM (Object-Relational Mapper): Prisma, por su seguridad de tipos y facilidad de uso con NestJS.

Microtarea 1.1.2: Gestión de Versiones

Para garantizar que todos los desarrolladores y los pipelines de Integración Continua/Despliegue Continuo (CI/CD) utilicen versiones idénticas de las tecnologías clave, se implementarán gestores de versiones. Esta práctica previene los comunes problemas de "funciona en mi máquina". Se utilizará nvm (Node Version Manager) para gestionar las versiones de Node.js y Docker para encapsular y versionar la base de datos PostgreSQL.

Microtarea 1.1.3: Configuración del IDE

Se establecerá una configuración estandarizada para el Entorno de Desarrollo Integrado (IDE) asistido por IA (por ejemplo, Cursor). Este estándar es fundamental para hacer cumplir la consistencia del estilo de código desde la primera línea. La configuración incluirá:
●	Extensiones recomendadas: Prettier para el formateo automático de código, ESLint para el análisis estático de código y la detección de patrones problemáticos, y la extensión oficial de Prisma para el resaltado de sintaxis y autocompletado en el esquema.
●	Configuraciones del formateador: Un archivo .prettierrc definirá reglas de formato (ancho de línea, uso de comillas, punto y coma, etc.) para unificar el estilo visual del código.
●	Configuraciones del espacio de trabajo: Un archivo settings.json de VSCode (o equivalente) configurará el guardado automático con formato y otras optimizaciones del flujo de trabajo.

Microtarea 1.1.4: Docker Compose para Desarrollo Local

Se creará un archivo docker-compose.yml para orquestar el entorno de desarrollo local. Este archivo definirá y configurará los servicios necesarios para la aplicación, permitiendo a cualquier desarrollador levantar el entorno completo con un solo comando (docker-compose up). Los servicios incluidos serán:
●	Base de Datos: Un contenedor ejecutando una instancia de PostgreSQL, con un volumen persistente para que los datos no se pierdan entre reinicios.
●	Backend: Un contenedor para la aplicación NestJS, que se conectará al contenedor de la base de datos.
●	Frontend: Un contenedor para la aplicación Next.js.

1.2. Estructura de Monorepo y Código Base

Se adoptará una estructura de monorepo para gestionar tanto el código del frontend como el del backend dentro de un único repositorio de Git. Este enfoque simplifica la gestión de dependencias, promueve el uso compartido de código (como tipos de TypeScript) y agiliza los procesos de construcción y despliegue.

Microtarea 1.2.1: Configuración de Herramientas de Monorepo

El proyecto se inicializará utilizando una herramienta moderna de gestión de monorepos como pnpm workspaces. Esta herramienta permite definir un package.json raíz para las dependencias de desarrollo globales (como TypeScript y Prettier) y espacios de trabajo separados para cada aplicación, en este caso apps/backend y apps/frontend.

Microtarea 1.2.2: Andamiaje de Directorios

Se definirá y creará la estructura de carpetas inicial para ambas aplicaciones, imponiendo patrones arquitectónicos desde el principio para garantizar la organización y escalabilidad del código.
●	Backend (NestJS):
○	src/modules: Contendrá los diferentes módulos de la aplicación (ej. auth, tasks, users).
○	src/core o src/common: Para componentes transversales como guards, interceptors y decoradores.
○	src/config: Para la gestión de la configuración y variables de entorno.
●	Frontend (Next.js):
○	src/app: Utilizando el App Router de Next.js para la estructura de rutas.
○	src/components: Para componentes de UI reutilizables (ej. Button, Modal).
○	src/lib: Para funciones de utilidad y clientes de API.
○	src/hooks: Para hooks de React personalizados que encapsulen lógica.

Microtarea 1.2.3: Configuración Compartida de TypeScript

Se creará un archivo tsconfig.json base en la raíz del monorepo. Los proyectos de frontend y backend extenderán esta configuración base, asegurando opciones de compilador consistentes y permitiendo la definición de alias de ruta compartidos (ej. @/types) para facilitar la importación de código común.

1.3. Fundación de UI/UX: El Sistema de Diseño

Esta sección traduce la identidad de marca de Telecom Personal Flow en un conjunto tangible y reutilizable de reglas de diseño y componentes de interfaz de usuario, garantizando una experiencia de usuario coherente y profesional.

Microtarea 1.3.1: Definición de la Paleta de Colores

Basándose en la identidad de marca de la empresa 2, se definirá la paleta de colores oficial en el archivo de configuración de Tailwind CSS (
tailwind.config.js). La selección de colores se hará con un propósito funcional claro:
●	Color de Acción Primario: #00B7FF (Dodger Blue).2 Se utilizará para botones primarios, enlaces, elementos de navegación activos y cualquier otro elemento que requiera la atención principal del usuario.
●	Paleta Secundaria y de Fondo: Se empleará una gama de azules y grises del esquema de Flow 3 para crear una jerarquía visual y una interfaz limpia.
○	#26428B (Dark Cornflower Blue): Para cabeceras, pies de página y elementos estructurales principales.
○	#D6E7EC (Azureish White): Para los fondos de página, proporcionando un lienzo neutro y legible.
○	#ADD8E6 (Light Blue): Para resaltados sutiles, fondos de tarjetas o estados hover.
●	Colores de Sistema y Retroalimentación: Se definirán colores semánticos estándar para comunicar estados del sistema al usuario de forma intuitiva.
○	Éxito: Un tono de verde claro y accesible para notificaciones de éxito y validaciones correctas.
○	Advertencia: Un tono de amarillo o ámbar para mensajes de advertencia o estados que requieren atención.
○	Error: Un tono de rojo claro para mensajes de error, validaciones fallidas y acciones destructivas.

Microtarea 1.3.2: Configuración de la Tipografía

Se definirá una escala tipográfica coherente en la configuración de Tailwind. Esto incluye la definición de familias de fuentes (si aplica), tamaños y grosores para todos los niveles de encabezados (h1 a h6), texto de párrafo, etiquetas de formularios y otros elementos textuales. Esto es fundamental para asegurar la jerarquía visual y la legibilidad en toda la aplicación.

Microtarea 1.3.3: Andamiaje de Componentes de UI Centrales

Se crearán los archivos iniciales para el primer conjunto de componentes de UI reutilizables. Estos componentes serán la base del sistema de diseño y se desarrollarán siguiendo un enfoque atómico.
●	Button.tsx: Componente de botón con variantes para acciones primarias, secundarias y de peligro.
●	Input.tsx: Componente de campo de texto con manejo de errores y etiquetas.
●	Modal.tsx: Componente de ventana modal para diálogos y confirmaciones.
●	Table.tsx: Componente de tabla para la visualización de datos, como el listado de tareas.

1.4. Marco de Desarrollo con IA: Master Control Prompt (MCP) y Reglas Contextuales

Este es el pilar de la estrategia de desarrollo asistido por IA, diseñado para dotar al asistente de IA de una "personalidad" persistente y un conjunto de reglas inviolables. El objetivo es asegurar que todo el código generado sea consistente, de alta calidad y esté perfectamente alineado con la arquitectura del proyecto, explotando al 100% la capacidad de la IA como se solicita.1

Microtarea 1.4.1: Definición del Master Control Prompt (MCP)

Este prompt actuará como el preámbulo o sistema de instrucciones para cada interacción significativa con la IA.
El MCP:
"Eres un desarrollador full-stack experto, especializado en el stack T3 (TypeScript, Tailwind, Next.js) y el framework NestJS con Prisma ORM. Estás construyendo un Sistema de Gestión de Tareas de Mantenimiento de nivel empresarial para una compañía de telecomunicaciones. Tu directiva principal es escribir código limpio, modular, escalable y altamente comprobable. Debes adherirte estrictamente a la arquitectura, estructura de archivos y convenciones de codificación establecidas. Todo el código debe estar en TypeScript y ser fuertemente tipado. Seguirás una arquitectura orientada a servicios en el backend y una arquitectura basada en componentes en el frontend. Prioriza siempre la seguridad, el rendimiento y la mantenibilidad. Antes de escribir código, confirma tu comprensión de la lógica de negocio específica proporcionada para la tarea en cuestión. Refiérete al esquema de la base de datos del proyecto y a la especificación de la API como la única fuente de verdad."

Microtarea 1.4.2: Definición de las Reglas de Guía (a incluir en los prompts)

Estas reglas se adjuntarán a prompts específicos para reforzar los principios clave en el contexto de una tarea particular.
1.	El Contexto es Rey: "Siempre comienza revisando el contexto proporcionado, incluyendo la lógica de negocio relevante de los documentos 1, el esquema de Prisma y los archivos de código existentes."
2.	Seguridad de Tipos Primero: "Todas las funciones, variables y payloads de API deben tener tipos explícitos de TypeScript. Utiliza interfaces o tipos definidos en un directorio compartido types siempre que sea posible."
3.	Lógica de Backend: "Toda la lógica de negocio debe estar encapsulada dentro de los servicios de NestJS. Los controladores deben ser delgados, responsables únicamente de manejar las peticiones/respuestas HTTP y llamar a los métodos de servicio apropiados."
4.	Lógica de Frontend: "Todos los componentes de UI deben ser componentes funcionales que utilicen React Hooks. Separa la lógica de negocio de la presentación utilizando hooks personalizados (ej. use...). La gestión de estado se manejará mediante React Context o Zustand."
5.	Manejo de Errores: "Implementa un manejo de errores robusto. Los servicios de backend deben lanzar excepciones específicas de NestJS (ej. NotFoundException, ForbiddenException). El frontend debe manejar con gracia los errores de la API y mostrar mensajes amigables para el usuario."
6.	Seguridad: "Sanea todas las entradas del usuario. Utiliza el constructor de consultas de Prisma para prevenir la inyección de SQL. Implementa comprobaciones de autorización en los servicios de backend antes de realizar cualquier acción."
7.	Pruebas: "Por cada método de servicio de backend que crees, genera también un archivo de prueba unitaria correspondiente usando Jest, mockeando todas las dependencias."
8.	Inmutabilidad: "Al actualizar el estado en el frontend, utiliza siempre patrones inmutables. Nunca mutes el estado o las props directamente."
9.	Documentación: "Añade comentarios JSDoc a todos los servicios, métodos públicos y funciones complejas, explicando su propósito, parámetros y valores de retorno."
La combinación del MCP y las Reglas de Guía no son meras instrucciones, sino una forma de "ingeniería de prompts" que funciona como un mecanismo de cumplimiento arquitectónico automatizado. Al recordarle constantemente a la IA los principios arquitectónicos centrales (backend orientado a servicios, controladores delgados, frontend basado en componentes), se impone la estructura deseada en cada pieza de código generado. Esto transforma a la IA de un simple generador de código a un socio que mantiene activamente la integridad arquitectónica del proyecto, reduciendo la necesidad de refactorización manual y asegurando la mantenibilidad a largo plazo.

Fase 2: Fundación del Backend - Modelos de Datos y Autenticación

Objetivo: Construir la columna vertebral de datos y la capa de seguridad de la aplicación. Esta fase traduce los complejos requisitos de negocio de los documentos de especificación 1 en un esquema de PostgreSQL robusto utilizando Prisma, e implementa un sistema de control de acceso flexible y multicapa.

2.1. Definición del Esquema de la Base de Datos con Prisma

Se modelarán todas las entidades de datos en un único archivo schema.prisma. Este archivo servirá como la única fuente de verdad para la estructura de la base de datos, desde la cual Prisma generará automáticamente el cliente de base de datos tipado.

Microtarea 2.1.1: Modelar Entidades Centrales

Se definirán los modelos Prisma para las entidades fundamentales del sistema: User, Provider, Region, Task y WorkOrder.

Microtarea 2.1.2: Modelar Catálogos de Recursos

Se crearán modelos para los catálogos de LaborCode (Mano de Obra) y MaterialCode, que contendrán el código, descripción y unidad de medida de cada ítem, como se especifica en la documentación.1 Adicionalmente, se creará un modelo
LaborCodePrice para almacenar los precios unitarios de la mano de obra, separado del catálogo principal para permitir actualizaciones manuales de precios sin alterar la definición del código.1

Microtarea 2.1.3: Modelar el Certificado y sus Componentes

Este es un modelo crítico y complejo. Se crearán modelos para Certificate, CertifiedLabor (que vincula un Certificate a un LaborCode con una cantidad), UsedMaterial y RecoveredMaterial. El modelo Certificate incluirá un sistema de versionado para cumplir con el requisito de mantener un historial de ediciones.1

Microtarea 2.1.4: Modelar Entidades de Soporte y Registro

Para cumplir con los requisitos de auditoría y lógica de flujo de trabajo, se crearán modelos para TaskStateHistory (para rastrear el ciclo de vida y habilitar la compleja lógica del estado "Observada"), AuditLog (para el registro inmutable de todas las acciones significativas 1), y
FileAttachment (para gestionar los archivos adjuntos).

Microtarea 2.1.5: Definir Relaciones y Restricciones

Se utilizará la sintaxis declarativa de Prisma para definir todas las relaciones entre modelos (uno a muchos, muchos a muchos), las restricciones de clave externa, los índices únicos para optimizar las consultas y los valores predeterminados. Por ejemplo, una Task tendrá una relación de uno a muchos con Provider, y una relación de muchos a muchos con FileAttachment.

Esquema Completo de la Base de Datos (schema.prisma)

A continuación se presenta el esquema completo de la base de datos, que sirve como el artefacto técnico central de esta fase.

Fragmento de código


// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ----------------------------------------
// Modelos de Autenticación y Usuarios
// ----------------------------------------

model User {
  id                    String    @id @default(cuid())
  email                 String    @unique
  name                  String
  passwordHash          String
  isActive              Boolean   @default(true)
  forcePasswordChange   Boolean   @default(true)
  passwordLastChangedAt DateTime  @default(now())
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt
  roleId                String
  role                  Role      @relation(fields: [roleId], references: [id])
  regions               Region  @relation("UserRegions")
  supervisorId          String?
  supervisor            User?     @relation("Supervision", fields: [supervisorId], references: [id])
  subordinates          User    @relation("Supervision")
  createdTasks          Task    @relation("CreatedByUser")
  auditLogs             AuditLog
}

model Role {
  id          String       @id @default(cuid())
  name        String       @unique
  description String?
  users       User
  permissions Permission
}

model Permission {
  id          String   @id @default(cuid())
  action      String // e.g., "task:create", "certificate:approve"
  description String?
  roles       Role
}

// ----------------------------------------
// Modelos de Negocio Principales
// ----------------------------------------

model Task {
  id               String            @id @default(cuid())
  // El ID legible por humanos, como un autoincremental o un formato específico
  displayId        Int               @unique @default(autoincrement())
  address          String
  details          String
  isSiniestro      Boolean           @default(false)
  siniestroOrder   String?
  ebos             String?
  status           TaskStatus        @default(ASIGNADA)
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt
  creatorId        String
  creator          User              @relation("CreatedByUser", fields: [creatorId], references: [id])
  providerId       String
  provider         Provider          @relation(fields: [providerId], references: [id])
  regionId         String
  region           Region            @relation(fields: [regionId], references: [id])
  workOrder        WorkOrder?
  certificates     Certificate
  stateHistory     TaskStateHistory
  attachments      FileAttachment  @relation("TaskAttachments")
  auditLogs        AuditLog
}

model WorkOrder {
  id        String   @id @default(cuid())
  woNumber  String   @unique // Formato "SA-000000"
  taskId    String   @unique
  task      Task     @relation(fields: [taskId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Provider {
  id      String   @id @default(cuid())
  name    String   @unique
  center  String?
  storage String?
  isActive Boolean @default(true)
  tasks   Task
}

model Region {
  id    String @id @default(cuid())
  name  String @unique // "GBA Sur", "CABA Norte", etc.
  tasks Task
  users User @relation("UserRegions")
}

// ----------------------------------------
// Modelos de Certificación
// ----------------------------------------

model Certificate {
  id                 String             @id @default(cuid())
  version            Int
  isActive           Boolean            @default(true)
  totalCost          Float
  iva                Float
  grandTotal         Float
  createdAt          DateTime           @default(now())
  updatedAt          DateTime           @updatedAt
  taskId             String
  task               Task               @relation(fields: [taskId], references: [id])
  previousVersionId  String?            @unique
  previousVersion    Certificate?       @relation("CertificateVersioning", fields: [previousVersionId], references: [id])
  nextVersion        Certificate?       @relation("CertificateVersioning")
  certifiedLabor     CertifiedLabor
  usedMaterials      UsedMaterial
  recoveredMaterials RecoveredMaterial
  attachments        FileAttachment   @relation("CertificateAttachments")

  @@unique([taskId, version])
}

model CertifiedLabor {
  id            String      @id @default(cuid())
  quantity      Float
  certificateId String
  certificate   Certificate @relation(fields: [certificateId], references: [id])
  laborCodeId   String
  laborCode     LaborCode   @relation(fields: [laborCodeId], references: [id])
}

model UsedMaterial {
  id            String       @id @default(cuid())
  quantity      Float
  certificateId String
  certificate   Certificate  @relation(fields: [certificateId], references: [id])
  materialCodeId String
  materialCode  MaterialCode @relation(fields: [materialCodeId], references: [id])
}

model RecoveredMaterial {
  id            String       @id @default(cuid())
  quantity      Float
  certificateId String
  certificate   Certificate  @relation(fields: [certificateId], references: [id])
  materialCodeId String
  materialCode  MaterialCode @relation(fields: [materialCodeId], references: [id])
}

// ----------------------------------------
// Catálogos y Datos Maestros
// ----------------------------------------

model LaborCode {
  id                 String           @id @default(cuid())
  code               String           @unique
  description        String
  unit               String // "HH", "Jornada", etc.
  requiresSupervisorAuth Boolean       @default(false)
  requiresManagerAuth    Boolean       @default(false)
  certifiedItems     CertifiedLabor
  prices             LaborCodePrice
}

model LaborCodePrice {
  id          String    @id @default(cuid())
  price       Float
  validFrom   DateTime
  createdAt   DateTime  @default(now())
  laborCodeId String
  laborCode   LaborCode @relation(fields: [laborCodeId], references: [id])
}

model MaterialCode {
  id                 String              @id @default(cuid())
  code               String              @unique
  description        String
  unit               String // "Metros", "Unidades", etc.
  usedItems          UsedMaterial
  recoveredItems     RecoveredMaterial
}

// ----------------------------------------
// Modelos de Soporte y Auditoría
// ----------------------------------------

model AuditLog {
  id          String   @id @default(cuid())
  timestamp   DateTime @default(now())
  action      String
  details     Json?
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  taskId      String?
  task        Task?    @relation(fields: [taskId], references: [id])
}

model TaskStateHistory {
  id        String     @id @default(cuid())
  timestamp DateTime   @default(now())
  fromState TaskStatus
  toState   TaskStatus
  notes     String?
  taskId    String
  task      Task       @relation(fields: [taskId], references: [id])
  actorId   String
}

model FileAttachment {
  id             String       @id @default(cuid())
  fileName       String
  fileUrl        String // URL a S3 o similar
  fileType       String
  uploadedAt     DateTime     @default(now())
  tasks          Task       @relation("TaskAttachments")
  certificates   Certificate@relation("CertificateAttachments")
}

// ----------------------------------------
// Enums
// ----------------------------------------

enum TaskStatus {
  ASIGNADA
  ASIGNADA_CON_WO
  PENDIENTE_DE_CERTIFICACION
  PENDIENTE_AUTORIZACION_SUPERVISOR
  PENDIENTE_APROBACION_ADMINISTRACION
  PENDIENTE_AUTORIZACION_GERENTE
  PENDIENTE_APROBACION_CERCO
  PASADA_A_PAGO
  OBSERVADA
  CANCELADA
}



2.2. Implementación del Sistema de Autenticación

Esta sección cubre el inicio de sesión del usuario, la gestión de sesiones y las políticas de contraseñas, utilizando JWT como estándar recomendado.1

Microtarea 2.2.1: Módulo de Autenticación

Se creará un nuevo módulo de NestJS llamado auth. Este módulo encapsulará toda la lógica relacionada con la autenticación, incluyendo el controlador, el servicio y la estrategia de Passport.js.

Microtarea 2.2.2: Endpoint de Inicio de Sesión

Se implementará un endpoint POST /auth/login. Este endpoint recibirá credenciales (email y contraseña), las validará contra la tabla User utilizando el servicio de autenticación y, en caso de éxito, generará un JSON Web Token (JWT).

Microtarea 2.2.3: Hashing de Contraseñas

Para garantizar la seguridad de las credenciales, todas las contraseñas de los usuarios se almacenarán en la base de datos como hashes. Se utilizará la biblioteca bcrypt para generar un hash y un salt para cada contraseña antes de su almacenamiento. El proceso de login comparará el hash de la contraseña proporcionada con el hash almacenado.

Microtarea 2.2.4: Estrategia JWT

Se configurará NestJS con Passport.js y el paquete passport-jwt para implementar una estrategia de autenticación basada en JWT. El payload del JWT contendrá información esencial y no sensible del usuario, como userId, roleId y una lista de regionIds a las que tiene acceso. Un JwtAuthGuard global protegerá los endpoints que requieran autenticación.

Microtarea 2.2.5: Implementación de Políticas de Contraseña

Se implementarán las políticas de seguridad específicas requeridas 1:
●	Cambio de contraseña en el primer inicio de sesión: El modelo User contendrá un flag forcePasswordChange. Si es true, el usuario será redirigido a una página de cambio de contraseña después de iniciar sesión.
●	Expiración de contraseña cada 30 días: El modelo User almacenará la fecha del último cambio de contraseña (passwordLastChangedAt). Un guard o interceptor global verificará esta fecha en cada petición y forzará el cambio si han pasado más de 30 días.
●	Complejidad de la contraseña: Durante la creación del usuario y el cambio de contraseña, una lógica de validación en el servicio se asegurará de que la nueva contraseña cumpla con los requisitos de complejidad (caracteres especiales, números, mayúsculas y minúsculas).

Microtarea 2.2.6: Invalidación de Sesión

El token JWT se configurará con un tiempo de expiración de 1 hora, como se especifica en los requisitos.1 Después de este período de inactividad, el token dejará de ser válido y el frontend deberá redirigir al usuario a la página de inicio de sesión para obtener un nuevo token.

2.3. Motor de Autorización Granular y Permisos

Esta es una de las partes más complejas del sistema, ya que implementa la matriz de control Estado / Rol / Acciones / Regiones.1 Un simple sistema de Control de Acceso Basado en Roles (RBAC) es insuficiente aquí. La lógica de autorización depende no solo del rol del usuario, sino también de los atributos del recurso al que se accede (como el estado y la región de una tarea). Por lo tanto, se debe implementar un sistema de Control de Acceso Basado en Atributos (ABAC).

Microtarea 2.3.1: Definir Modelos de Roles y Permisos

Como se muestra en el esquema de Prisma, los modelos Role y Permission ya están definidos. Un Role se asigna a un User, y un Role tiene una relación de muchos a muchos con Permission. Cada Permission representa una acción atómica en el sistema (ej. task:edit, certificate:approve).

Microtarea 2.3.2: Crear un Guard de Permisos Dinámico

Se desarrollará un PermissionsGuard de NestJS personalizado. Este guard será el núcleo del motor de autorización y se aplicará a nivel de controlador o de endpoint específico. Utilizará un decorador personalizado (ej. @RequirePermission('task:edit')) para especificar la acción que se está protegiendo.

Microtarea 2.3.3: Implementar la Lógica ABAC

El PermissionsGuard realizará los siguientes pasos:
1.	Extraerá el userId del token JWT.
2.	Consultará la base de datos para obtener el rol del usuario y sus permisos asociados.
3.	Verificará si el usuario tiene el permiso básico requerido por el decorador.
4.	Si el permiso requiere una validación de atributos (como la mayoría de las acciones sobre tareas), extraerá el taskId de los parámetros de la solicitud.
5.	Consultará la base de datos para obtener el objeto Task completo, incluyendo su status, regionId, y providerId.
6.	Aplicará la lógica de negocio compleja: comparará el rol del usuario, el estado de la tarea, la región de la tarea y cualquier otro atributo relevante contra la matriz de permisos para tomar la decisión final de permitir o denegar el acceso, lanzando una ForbiddenException si la comprobación falla.

Microtarea 2.3.4: Sembrar Roles y Permisos Iniciales

Se creará un script de "seeding" de base de datos utilizando Prisma. Este script poblará las tablas Role y Permission con los datos iniciales necesarios para que la aplicación funcione, incluyendo los roles "Superadministrador" y "Auditoría" con sus permisos específicos, como se describe en la documentación.1

Matriz Maestra de Permisos (Estado/Rol/Acción)

Esta tabla sirve como la especificación funcional para la implementación del PermissionsGuard.

Estado de la Tarea	Rol de Usuario	Acción	Permitido	Condiciones / Notas
N/A	Creador de Tareas	task:create	Sí	El usuario debe tener asignada al menos una región/proveedor.
Asignada	Administración	task:assign-wo	Sí	
Asignada	Creador	task:cancel	Sí	La tarea no debe haber sido certificada nunca.1
Asignada con WO	Proveedor	certificate:emit	Sí	El usuario debe pertenecer al proveedor asignado a la tarea.
Asignada con WO	Proveedor	task:claim-wo	No	Esta acción es para el estado Asignada sin WO.1
Pendiente de Certificación	Creador	certificate:approve	Sí	
Pendiente de Certificación	Creador	certificate:observe	Sí	Devuelve la tarea al Proveedor.1
Pendiente de Certificación	Creador	certificate:edit	Sí	El creador puede editar el certificado emitido por el proveedor.1
Pendiente de Certificación	Supervisor del Creador	certificate:edit	Sí	Puede intervenir y editar en lugar del creador.1
Pendiente Autorización Supervisor	Supervisor del Creador	certificate:approve	Sí	Solo si el usuario es el supervisor directo del creador de la tarea.
Pendiente Autorización Supervisor	Supervisor del Creador	certificate:observe	Sí	Devuelve la tarea a Pendiente de Certificación.1
Pendiente Aprobación Administración	Administración	certificate:approve	Sí	
Pendiente Aprobación Administración	Administración	certificate:observe	Sí	Devuelve a Pendiente de Certificación (salteando Supervisor).1
Pendiente Autorización Gerente	Gerente	certificate:approve	Sí	
Pendiente Autorización Gerente	Gerente	certificate:observe	Sí	Devuelve a Pendiente Aprobación Administración.1
Pendiente Aprobación CERCO	CERCO	certificate:approve	Sí	
Pendiente Aprobación CERCO	CERCO	certificate:observe	Sí	Devuelve a Pendiente Aprobación Administración (salteando Gerente).1
Observada	Proveedor	task:cancel	Sí	Solo si la observación está en manos del proveedor.1
Observada	Proveedor	certificate:edit	Sí	Solo si la observación está en manos del proveedor.1
(Cualquiera)	Auditoría	(Cualquier acción de escritura)	No	El rol de auditoría solo tiene permisos de visualización global.1
(Cualquiera)	Superadministrador	(Cualquier acción)	Sí	El Superadministrador tiene acceso total.

Fase 3: Implementación de la Lógica de Negocio Central (Servicios de Backend)

Objetivo: Codificar el "cerebro" de la aplicación. Esta fase se centra en traducir las complejas reglas de negocio, los flujos de trabajo y los ciclos de vida definidos en los documentos en servicios de NestJS modulares, desacoplados y altamente comprobables.

3.1. Máquina de Estados del Ciclo de Vida de la Tarea

Este servicio será el guardián de todas las transiciones de estado de una tarea. Su responsabilidad es garantizar la integridad de los datos y hacer cumplir las complejas reglas del flujo de trabajo, previniendo que las tareas lleguen a estados inconsistentes.

Microtarea 3.1.1: Crear TaskLifecycleService

Se creará un nuevo servicio en el módulo de tareas. Este servicio contendrá métodos explícitos para cada transición de estado posible, como approveCertificateByCreator(), observeByAdmin(), cancelTask(), etc. Nombrar los métodos de forma explícita mejora la legibilidad y la intención del código.

Microtarea 3.1.2: Implementar la Lógica de Transición de Estado

Cada método en TaskLifecycleService seguirá un patrón estricto:
1.	Validación: Primero, verificará si la transición solicitada es válida desde el estado actual de la tarea. Por ejemplo, una llamada a approveByCerco() fallará si la tarea no está en el estado PENDIENTE_APROBACION_CERCO.
2.	Actualización: Si la validación es exitosa, actualizará el estado de la tarea en la base de datos.
3.	Historial: Creará un nuevo registro en la tabla TaskStateHistory para documentar la transición, incluyendo el estado anterior, el nuevo estado y el usuario que realizó la acción.
4.	Auditoría: Llamará al AuditLogService para registrar el evento en el log de auditoría general.

Microtarea 3.1.3: Implementar el Flujo "Observada"

Esta es la pieza de lógica más compleja del ciclo de vida, basada en las reglas detalladas en los documentos.1 El método
observeTask() encapsulará esta lógica:
1.	Recibirá el taskId, el userId del observador y un comentario obligatorio.
2.	Determinará el rol del observador (Creador, Supervisor, Administración, etc.).
3.	Basado en el rol del observador, consultará la tabla TaskStateHistory para determinar el estado de retorno correcto.
4.	Implementará la lógica de "salto": si la regla dicta que se debe volver a PENDIENTE_APROBACION_ADMINISTRACION desde PENDIENTE_APROBACION_CERCO, el servicio se asegurará de saltar el estado intermedio PENDIENTE_AUTORIZACION_GERENTE.
5.	El estado de la tarea se establecerá en OBSERVADA, y se podría utilizar un campo adicional o una tabla relacionada para indicar a qué rol/usuario se le ha devuelto la tarea para su revisión.

Microtarea 3.1.4: Desencadenar Notificaciones

Después de cada cambio de estado exitoso, el TaskLifecycleService emitirá un evento utilizando el EventEmitterModule de NestJS. Por ejemplo, this.eventEmitter.emit('task.needs_approval', { taskId, role: 'Supervisor' }). Un módulo de notificaciones (a desarrollar en una fase posterior) escuchará estos eventos y enviará las notificaciones correspondientes por correo electrónico o dentro de la aplicación, según la configuración del sistema.1

Matriz de Transición de Estados de Tarea

Esta matriz visualiza el flujo de trabajo completo y sirve como la especificación principal para el TaskLifecycleService.

Estado Actual	Acción	Rol Ejecutor	Estado Siguiente	Notas
ASIGNADA	Asignar WO	Administración	ASIGNADA_CON_WO	
ASIGNADA	Cancelar Tarea	Creador	CANCELADA	1
ASIGNADA	Reclamar WO	Proveedor	ASIGNADA	Desencadena notificación a Administración.1
ASIGNADA_CON_WO	Emitir Certificado	Proveedor	PENDIENTE_DE_CERTIFICACION	
PENDIENTE_DE_CERTIFICACION	Aprobar Certificado	Creador	PENDIENTE_AUTORIZACION_SUPERVISOR / PENDIENTE_APROBACION_ADMINISTRACION	Condicional: depende de si el creador tiene supervisor y si hay MO que requieran su autorización.1
PENDIENTE_DE_CERTIFICACION	Observar Certificado	Creador	OBSERVADA	Devuelve al Proveedor para edición.1
PENDIENTE_AUTORIZACION_SUPERVISOR	Aprobar Certificado	Supervisor	PENDIENTE_APROBACION_ADMINISTRACION	
PENDIENTE_AUTORIZACION_SUPERVISOR	Observar Certificado	Supervisor	PENDIENTE_DE_CERTIFICACION	Devuelve al Creador.1
PENDIENTE_APROBACION_ADMINISTRACION	Aprobar Certificado	Administración	PENDIENTE_AUTORIZACION_GERENTE / PENDIENTE_APROBACION_CERCO	Condicional: depende de si hay MO que requieran autorización del gerente.1
PENDIENTE_APROBACION_ADMINISTRACION	Observar Certificado	Administración	PENDIENTE_DE_CERTIFICACION	Salta al Supervisor si existió.1
PENDIENTE_AUTORIZACION_GERENTE	Aprobar Certificado	Gerente	PENDIENTE_APROBACION_CERCO	
PENDIENTE_AUTORIZACION_GERENTE	Observar Certificado	Gerente	PENDIENTE_APROBACION_ADMINISTRACION	1
PENDIENTE_APROBACION_CERCO	Aprobar Certificado	CERCO	PASADA_A_PAGO	Estado final, bloquea la tarea.1
PENDIENTE_APROBACION_CERCO	Observar Certificado	CERCO	PENDIENTE_APROBACION_ADMINISTRACION	Salta al Gerente.1
OBSERVADA	Editar y Re-emitir Cert.	Proveedor	PENDIENTE_DE_CERTIFICACION	Solo si la tarea fue devuelta al Proveedor.
OBSERVADA	Cancelar Tarea	Proveedor	CANCELADA	Solo si la tarea fue devuelta al Proveedor.1

3.2. Servicio de Gestión de Certificados

Este servicio se encarga de toda la lógica relacionada con la creación, edición, versionado y cálculo de costos de los certificados de trabajo.

Microtarea 3.2.1: Crear CertificateService

Se creará un servicio dedicado dentro de un módulo de certificados o tareas para encapsular esta lógica compleja.

Microtarea 3.2.2: Implementar emitCertificate

Este método será responsable de crear un nuevo certificado. Para garantizar la atomicidad (que todas las operaciones se completen con éxito o ninguna lo haga), se ejecutará dentro de una transacción de base de datos de Prisma ($transaction). La transacción incluirá:
1.	La creación del registro principal Certificate.
2.	La creación de todos los registros asociados en CertifiedLabor, UsedMaterial y RecoveredMaterial.

Microtarea 3.2.3: Implementar la Lógica de Cálculo de Costos

Basado en los requisitos explícitos 1, el servicio implementará la siguiente lógica de cálculo:
1.	Para cada ítem en CertifiedLabor, buscará el precio más reciente en la tabla LaborCodePrice.
2.	Calculará el subtotal multiplicando cantidad * precio para cada ítem de mano de obra.
3.	Sumará todos los subtotales para obtener el totalCost.
4.	Calculará el 21% de IVA sobre el totalCost.
5.	Calculará el grandTotal (costo total + IVA).
6.	Se implementará una validación estricta para prohibir la emisión de certificados con un grandTotal de $0.1
7.	Los materiales no contribuyen al costo; solo se registra su cantidad.1

Microtarea 3.2.4: Implementar el Versionado de Certificados

Para cumplir con el requisito de un historial de cambios en los certificados 1, el método
editCertificate (accesible para Proveedores después de una observación, o para Creadores/Supervisores) no modificará el registro existente. En su lugar, implementará un patrón de "soft delete" y versionado:
1.	Marcará el certificado actual como inactivo (isActive = false).
2.	Creará un nuevo registro Certificate con un número de versión incrementado.
3.	El nuevo certificado se vinculará al anterior a través del campo previousVersionId.
4.	Este enfoque crea un historial inmutable y auditable de todos los cambios realizados en un certificado.

Microtarea 3.2.5: Manejar Archivos Adjuntos

El servicio incluirá métodos para gestionar la carga de archivos. Estos métodos se encargarán de:
1.	Recibir los archivos subidos.
2.	Validar que los tipos de archivo estén dentro de la lista permitida (Word, Excel, PDF, imágenes, etc.).1
3.	Subir el archivo a un servicio de almacenamiento de objetos (como AWS S3).
4.	Crear un registro en la tabla FileAttachment con la URL del archivo y metadatos.
5.	Asociar el registro FileAttachment con la tarea o el certificado correspondiente.

3.3. Servicios de Gestión de Usuarios y Proveedores

Este servicio encapsula la lógica administrativa para gestionar usuarios del sistema y proveedores externos, funcionalidades que serán utilizadas principalmente por el rol de Superadministrador.

Microtarea 3.3.1: Crear AdminService

Se creará un servicio de administración para centralizar estas operaciones de alto nivel.

Microtarea 3.3.2: Implementar CRUD de Usuarios

El servicio contendrá métodos para createUser, updateUser y deactivateUser.
●	El método createUser generará una contraseña temporal segura, establecerá el flag forcePasswordChange en true y desencadenará el envío de un correo electrónico de invitación con un enlace para el primer inicio de sesión.1

Microtarea 3.3.3: Implementar Gestión de Roles y Permisos

El servicio proporcionará endpoints para que el Superadministrador pueda crear, leer, actualizar y eliminar roles, así como asignar y revocar permisos a dichos roles. Esta será la API que respalde la interfaz de gestión de roles en el frontend.

Microtarea 3.3.4: Implementar Lógica de Desactivación de Proveedores

Como se especifica en los requisitos 1, la desactivación de un proveedor no debe eliminar sus datos históricos. El método
deactivateProvider simplemente establecerá el flag isActive del proveedor en false. La lógica de negocio en otros servicios (como la creación de tareas) deberá filtrar y no permitir la asignación de nuevas tareas a proveedores inactivos.

Microtarea 3.3.5: Manejar Caso Límite de Desactivación de Usuario

Se implementará una salvaguarda crítica según lo definido en los requisitos.1 El método
deactivateUser primero verificará si el usuario tiene alguna tarea pendiente de su acción (ej. un certificado pendiente de su aprobación). Si es así, la operación fallará y devolverá un error, obligando al Superadministrador a reasignar manualmente esas tareas antes de poder desactivar al usuario.

3.4. Servicio de Registro de Auditoría Inmutable

Este servicio es una preocupación transversal (cross-cutting concern) que será utilizado por todos los demás servicios de negocio para registrar acciones significativas, cumpliendo con el requisito de un "log de auditoría inmutable".1

Microtarea 3.4.1: Crear AuditLogService

Se creará un servicio dedicado y global para el registro de auditoría.

Microtarea 3.4.2: Implementar el Método logAction

Este servicio expondrá un único método principal, logAction. Este método recibirá parámetros como userId, action (una cadena descriptiva, ej. "CERTIFICATE_APPROVED"), taskId (opcional) y un objeto details JSON para almacenar contexto adicional (ej. { fromState: 'PENDING', toState: 'APPROVED' }). El método creará un nuevo registro en la tabla AuditLog.

Microtarea 3.4.3: Integrar el Registro en Otros Servicios

Este servicio será inyectado como una dependencia en todos los demás servicios de negocio. Se realizarán llamadas a auditLogService.logAction() en puntos críticos del código:
●	Después de cada cambio de estado en TaskLifecycleService.
●	Después de la creación o edición de un certificado en CertificateService.
●	Después de la creación o desactivación de un usuario en AdminService.
●	Después de cualquier otra acción significativa que deba ser registrada para futuras auditorías o resolución de disputas.
La implementación de estos tres sistemas de registro —TaskStateHistory, versionado de certificados y AuditLog— no debe verse como esfuerzos aislados. Son tres facetas de una necesidad central: integridad y trazabilidad histórica. El TaskStateHistory es un log especializado para el flujo de trabajo. El versionado de certificados es un log del contenido de los datos. El AuditLog es el registro general de las acciones del usuario. Una arquitectura robusta se asegurará de que estos sistemas se interconecten. Por ejemplo, cuando se edita un certificado, el AuditLogService registrará el evento, y su campo details contendrá referencias tanto al ID del certificado antiguo como al del nuevo, creando una rica red de datos históricos que es fundamental para la transparencia y la resolución de disputas.
Obras citadas
1.	Stack Tecnológico Recomendado.docx
2.	Personal Flow Ayuda Logo & Brand Assets (SVG, PNG and vector) - Brandfetch, fecha de acceso: septiembre 22, 2025, https://brandfetch.com/cablevisionfibertel.com.ar
3.	Flow Color Scheme - Palettes - SchemeColor.com, fecha de acceso: septiembre 22, 2025, https://www.schemecolor.com/flow.php
