# ========================================
# Script para configurar PostgreSQL Portable
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configuracion de PostgreSQL Portable" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Crear directorio para PostgreSQL Portable
$postgresDir = "postgresql-portable"
if (-not (Test-Path $postgresDir)) {
    New-Item -ItemType Directory -Path $postgresDir -Force
    Write-Host "✓ Directorio $postgresDir creado" -ForegroundColor Green
}

# Cambiar al directorio
Set-Location $postgresDir

Write-Host ""
Write-Host "📥 Descargando PostgreSQL Portable..." -ForegroundColor Yellow
Write-Host ""

# URL de descarga de PostgreSQL Portable
$downloadUrl = "https://get.enterprisedb.com/postgresql/postgresql-16.1-1-windows-x64-binaries.zip"
$zipFile = "postgresql-16.1-1-windows-x64-binaries.zip"

Write-Host "URL de descarga: $downloadUrl" -ForegroundColor Blue
Write-Host ""
Write-Host "Por favor descarga manualmente PostgreSQL desde:" -ForegroundColor Yellow
Write-Host "https://www.postgresql.org/download/windows/" -ForegroundColor Blue
Write-Host ""
Write-Host "O usa esta version portable directa:" -ForegroundColor Yellow
Write-Host "$downloadUrl" -ForegroundColor Blue
Write-Host ""
Write-Host "Una vez descargado:" -ForegroundColor Yellow
Write-Host "1. Extrae el contenido en la carpeta: $postgresDir" -ForegroundColor White
Write-Host "2. Ejecuta: .\init-postgresql.ps1" -ForegroundColor White
Write-Host ""

# Crear script de inicialización
$initScript = @"
# ========================================
# Script de inicialización de PostgreSQL
# ========================================

Write-Host "Inicializando PostgreSQL..." -ForegroundColor Cyan

# Buscar el directorio de PostgreSQL
`$postgresBin = Get-ChildItem -Path . -Recurse -Name "initdb.exe" | Select-Object -First 1
if (`$postgresBin) {
    `$postgresDir = Split-Path (Split-Path `$postgresBin)
    `$binDir = Join-Path `$postgresDir "bin"
    
    Write-Host "✓ PostgreSQL encontrado en: `$postgresDir" -ForegroundColor Green
    
    # Crear directorio de datos
    `$dataDir = "data"
    if (-not (Test-Path `$dataDir)) {
        New-Item -ItemType Directory -Path `$dataDir -Force
        Write-Host "✓ Directorio de datos creado" -ForegroundColor Green
    }
    
    # Inicializar base de datos
    `$initdbPath = Join-Path `$binDir "initdb.exe"
    `$pgctlPath = Join-Path `$binDir "pg_ctl.exe"
    `$psqlPath = Join-Path `$binDir "psql.exe"
    
    Write-Host "Inicializando base de datos..." -ForegroundColor Yellow
    & `$initdbPath -D `$dataDir -U postgres --auth-local=trust --auth-host=md5
    
    if (`$LASTEXITCODE -eq 0) {
        Write-Host "✓ Base de datos inicializada" -ForegroundColor Green
        
        # Crear base de datos sgm_maintenance
        Write-Host "Creando base de datos sgm_maintenance..." -ForegroundColor Yellow
        & `$pgctlPath -D `$dataDir start
        
        Start-Sleep 3
        
        & `$psqlPath -U postgres -c "CREATE DATABASE sgm_maintenance;"
        
        if (`$LASTEXITCODE -eq 0) {
            Write-Host "✓ Base de datos sgm_maintenance creada" -ForegroundColor Green
            Write-Host ""
            Write-Host "🎉 PostgreSQL Portable configurado correctamente!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Para iniciar PostgreSQL:" -ForegroundColor Yellow
            Write-Host "& `$pgctlPath -D `$dataDir start" -ForegroundColor White
            Write-Host ""
            Write-Host "Para detener PostgreSQL:" -ForegroundColor Yellow
            Write-Host "& `$pgctlPath -D `$dataDir stop" -ForegroundColor White
        } else {
            Write-Host "✗ Error creando base de datos" -ForegroundColor Red
        }
        
        & `$pgctlPath -D `$dataDir stop
    } else {
        Write-Host "✗ Error inicializando base de datos" -ForegroundColor Red
    }
} else {
    Write-Host "✗ PostgreSQL no encontrado. Asegurate de haber extraido los archivos correctamente." -ForegroundColor Red
}
"@

$initScript | Out-File -FilePath "init-postgresql.ps1" -Encoding UTF8
Write-Host "✓ Script de inicialización creado: init-postgresql.ps1" -ForegroundColor Green

Write-Host ""
Write-Host "📋 Pasos siguientes:" -ForegroundColor Cyan
Write-Host "1. Descarga PostgreSQL desde: https://www.postgresql.org/download/windows/" -ForegroundColor White
Write-Host "2. Extrae el contenido en la carpeta: $postgresDir" -ForegroundColor White
Write-Host "3. Ejecuta: .\init-postgresql.ps1" -ForegroundColor White
Write-Host "4. Una vez configurado, ejecuta: .\start-postgresql.ps1" -ForegroundColor White