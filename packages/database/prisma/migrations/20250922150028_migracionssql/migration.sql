-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "forcePasswordChange" BOOLEAN NOT NULL DEFAULT true,
    "passwordLastChangedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "roleId" TEXT NOT NULL,
    "supervisorId" TEXT,
    CONSTRAINT "User_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "User_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT
);

-- CreateTable
CREATE TABLE "Permission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "action" TEXT NOT NULL,
    "description" TEXT
);

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "displayId" INTEGER NOT NULL,
    "address" TEXT NOT NULL,
    "details" TEXT NOT NULL,
    "isSiniestro" BOOLEAN NOT NULL DEFAULT false,
    "siniestroOrder" TEXT,
    "ebos" TEXT,
    "status" TEXT NOT NULL DEFAULT 'ASIGNADA',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "creatorId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "regionId" TEXT NOT NULL,
    CONSTRAINT "Task_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Task_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Task_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "Region" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WorkOrder" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "woNumber" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "WorkOrder_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Provider" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "center" TEXT,
    "storage" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true
);

-- CreateTable
CREATE TABLE "Region" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Certificate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "version" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "totalCost" REAL NOT NULL,
    "iva" REAL NOT NULL,
    "grandTotal" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "taskId" TEXT NOT NULL,
    "previousVersionId" TEXT,
    CONSTRAINT "Certificate_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Certificate_previousVersionId_fkey" FOREIGN KEY ("previousVersionId") REFERENCES "Certificate" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CertifiedLabor" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "quantity" REAL NOT NULL,
    "certificateId" TEXT NOT NULL,
    "laborCodeId" TEXT NOT NULL,
    CONSTRAINT "CertifiedLabor_certificateId_fkey" FOREIGN KEY ("certificateId") REFERENCES "Certificate" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CertifiedLabor_laborCodeId_fkey" FOREIGN KEY ("laborCodeId") REFERENCES "LaborCode" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "UsedMaterial" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "quantity" REAL NOT NULL,
    "certificateId" TEXT NOT NULL,
    "materialCodeId" TEXT NOT NULL,
    CONSTRAINT "UsedMaterial_certificateId_fkey" FOREIGN KEY ("certificateId") REFERENCES "Certificate" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "UsedMaterial_materialCodeId_fkey" FOREIGN KEY ("materialCodeId") REFERENCES "MaterialCode" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RecoveredMaterial" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "quantity" REAL NOT NULL,
    "certificateId" TEXT NOT NULL,
    "materialCodeId" TEXT NOT NULL,
    CONSTRAINT "RecoveredMaterial_certificateId_fkey" FOREIGN KEY ("certificateId") REFERENCES "Certificate" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RecoveredMaterial_materialCodeId_fkey" FOREIGN KEY ("materialCodeId") REFERENCES "MaterialCode" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LaborCode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "requiresSupervisorAuth" BOOLEAN NOT NULL DEFAULT false,
    "requiresManagerAuth" BOOLEAN NOT NULL DEFAULT false
);

-- CreateTable
CREATE TABLE "LaborCodePrice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "price" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "laborCodeId" TEXT NOT NULL,
    CONSTRAINT "LaborCodePrice_laborCodeId_fkey" FOREIGN KEY ("laborCodeId") REFERENCES "LaborCode" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MaterialCode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "unit" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action" TEXT NOT NULL,
    "details" TEXT,
    "userId" TEXT NOT NULL,
    "taskId" TEXT,
    CONSTRAINT "AuditLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "AuditLog_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TaskStateHistory" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "timestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fromState" TEXT NOT NULL,
    "toState" TEXT NOT NULL,
    "notes" TEXT,
    "taskId" TEXT NOT NULL,
    "actorId" TEXT NOT NULL,
    CONSTRAINT "TaskStateHistory_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FileAttachment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fileName" TEXT NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "uploadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "_RolePermissions" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_RolePermissions_A_fkey" FOREIGN KEY ("A") REFERENCES "Permission" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_RolePermissions_B_fkey" FOREIGN KEY ("B") REFERENCES "Role" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_UserRegions" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_UserRegions_A_fkey" FOREIGN KEY ("A") REFERENCES "Region" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_UserRegions_B_fkey" FOREIGN KEY ("B") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_CertificateAttachments" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_CertificateAttachments_A_fkey" FOREIGN KEY ("A") REFERENCES "Certificate" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_CertificateAttachments_B_fkey" FOREIGN KEY ("B") REFERENCES "FileAttachment" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_TaskAttachments" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_TaskAttachments_A_fkey" FOREIGN KEY ("A") REFERENCES "FileAttachment" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_TaskAttachments_B_fkey" FOREIGN KEY ("B") REFERENCES "Task" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_roleId_idx" ON "User"("roleId");

-- CreateIndex
CREATE INDEX "User_isActive_idx" ON "User"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "Role_name_key" ON "Role"("name");

-- CreateIndex
CREATE INDEX "Role_name_idx" ON "Role"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Permission_action_key" ON "Permission"("action");

-- CreateIndex
CREATE INDEX "Permission_action_idx" ON "Permission"("action");

-- CreateIndex
CREATE UNIQUE INDEX "Task_displayId_key" ON "Task"("displayId");

-- CreateIndex
CREATE INDEX "Task_status_idx" ON "Task"("status");

-- CreateIndex
CREATE INDEX "Task_createdAt_idx" ON "Task"("createdAt");

-- CreateIndex
CREATE INDEX "Task_providerId_idx" ON "Task"("providerId");

-- CreateIndex
CREATE INDEX "Task_regionId_idx" ON "Task"("regionId");

-- CreateIndex
CREATE INDEX "Task_creatorId_idx" ON "Task"("creatorId");

-- CreateIndex
CREATE INDEX "Task_displayId_idx" ON "Task"("displayId");

-- CreateIndex
CREATE UNIQUE INDEX "WorkOrder_woNumber_key" ON "WorkOrder"("woNumber");

-- CreateIndex
CREATE UNIQUE INDEX "WorkOrder_taskId_key" ON "WorkOrder"("taskId");

-- CreateIndex
CREATE INDEX "WorkOrder_woNumber_idx" ON "WorkOrder"("woNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Provider_name_key" ON "Provider"("name");

-- CreateIndex
CREATE INDEX "Provider_name_idx" ON "Provider"("name");

-- CreateIndex
CREATE INDEX "Provider_isActive_idx" ON "Provider"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "Region_name_key" ON "Region"("name");

-- CreateIndex
CREATE INDEX "Region_name_idx" ON "Region"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Certificate_previousVersionId_key" ON "Certificate"("previousVersionId");

-- CreateIndex
CREATE INDEX "Certificate_taskId_idx" ON "Certificate"("taskId");

-- CreateIndex
CREATE INDEX "Certificate_isActive_idx" ON "Certificate"("isActive");

-- CreateIndex
CREATE INDEX "Certificate_version_idx" ON "Certificate"("version");

-- CreateIndex
CREATE UNIQUE INDEX "Certificate_taskId_version_key" ON "Certificate"("taskId", "version");

-- CreateIndex
CREATE INDEX "CertifiedLabor_certificateId_idx" ON "CertifiedLabor"("certificateId");

-- CreateIndex
CREATE INDEX "CertifiedLabor_laborCodeId_idx" ON "CertifiedLabor"("laborCodeId");

-- CreateIndex
CREATE INDEX "UsedMaterial_certificateId_idx" ON "UsedMaterial"("certificateId");

-- CreateIndex
CREATE INDEX "UsedMaterial_materialCodeId_idx" ON "UsedMaterial"("materialCodeId");

-- CreateIndex
CREATE INDEX "RecoveredMaterial_certificateId_idx" ON "RecoveredMaterial"("certificateId");

-- CreateIndex
CREATE INDEX "RecoveredMaterial_materialCodeId_idx" ON "RecoveredMaterial"("materialCodeId");

-- CreateIndex
CREATE UNIQUE INDEX "LaborCode_code_key" ON "LaborCode"("code");

-- CreateIndex
CREATE INDEX "LaborCode_code_idx" ON "LaborCode"("code");

-- CreateIndex
CREATE INDEX "LaborCode_requiresSupervisorAuth_idx" ON "LaborCode"("requiresSupervisorAuth");

-- CreateIndex
CREATE INDEX "LaborCode_requiresManagerAuth_idx" ON "LaborCode"("requiresManagerAuth");

-- CreateIndex
CREATE INDEX "LaborCodePrice_laborCodeId_idx" ON "LaborCodePrice"("laborCodeId");

-- CreateIndex
CREATE INDEX "LaborCodePrice_validFrom_idx" ON "LaborCodePrice"("validFrom");

-- CreateIndex
CREATE UNIQUE INDEX "MaterialCode_code_key" ON "MaterialCode"("code");

-- CreateIndex
CREATE INDEX "MaterialCode_code_idx" ON "MaterialCode"("code");

-- CreateIndex
CREATE INDEX "AuditLog_timestamp_idx" ON "AuditLog"("timestamp");

-- CreateIndex
CREATE INDEX "AuditLog_userId_idx" ON "AuditLog"("userId");

-- CreateIndex
CREATE INDEX "AuditLog_taskId_idx" ON "AuditLog"("taskId");

-- CreateIndex
CREATE INDEX "AuditLog_action_idx" ON "AuditLog"("action");

-- CreateIndex
CREATE INDEX "TaskStateHistory_taskId_idx" ON "TaskStateHistory"("taskId");

-- CreateIndex
CREATE INDEX "TaskStateHistory_timestamp_idx" ON "TaskStateHistory"("timestamp");

-- CreateIndex
CREATE INDEX "TaskStateHistory_fromState_idx" ON "TaskStateHistory"("fromState");

-- CreateIndex
CREATE INDEX "TaskStateHistory_toState_idx" ON "TaskStateHistory"("toState");

-- CreateIndex
CREATE INDEX "FileAttachment_fileName_idx" ON "FileAttachment"("fileName");

-- CreateIndex
CREATE INDEX "FileAttachment_fileType_idx" ON "FileAttachment"("fileType");

-- CreateIndex
CREATE INDEX "FileAttachment_uploadedAt_idx" ON "FileAttachment"("uploadedAt");

-- CreateIndex
CREATE UNIQUE INDEX "_RolePermissions_AB_unique" ON "_RolePermissions"("A", "B");

-- CreateIndex
CREATE INDEX "_RolePermissions_B_index" ON "_RolePermissions"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_UserRegions_AB_unique" ON "_UserRegions"("A", "B");

-- CreateIndex
CREATE INDEX "_UserRegions_B_index" ON "_UserRegions"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_CertificateAttachments_AB_unique" ON "_CertificateAttachments"("A", "B");

-- CreateIndex
CREATE INDEX "_CertificateAttachments_B_index" ON "_CertificateAttachments"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_TaskAttachments_AB_unique" ON "_TaskAttachments"("A", "B");

-- CreateIndex
CREATE INDEX "_TaskAttachments_B_index" ON "_TaskAttachments"("B");
