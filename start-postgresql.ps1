# ========================================
# Script para iniciar PostgreSQL Portable
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Iniciando PostgreSQL Portable" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Buscar el directorio de PostgreSQL
$postgresBin = Get-ChildItem -Path "postgresql-portable" -Recurse -Name "pg_ctl.exe" | Select-Object -First 1
if ($postgresBin) {
    $postgresDir = Split-Path (Split-Path $postgresBin)
    $binDir = Join-Path $postgresDir "bin"
    $dataDir = Join-Path $postgresDir "data"
    
    Write-Host "✓ PostgreSQL encontrado en: $postgresDir" -ForegroundColor Green
    
    $pgctlPath = Join-Path $binDir "pg_ctl.exe"
    
    # Verificar si ya está corriendo
    $process = Get-Process -Name "postgres" -ErrorAction SilentlyContinue
    if ($process) {
        Write-Host "⚠ PostgreSQL ya está ejecutándose" -ForegroundColor Yellow
        Write-Host "PID: $($process.Id)" -ForegroundColor White
    } else {
        Write-Host "Iniciando PostgreSQL..." -ForegroundColor Yellow
        & $pgctlPath -D $dataDir start
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ PostgreSQL iniciado correctamente" -ForegroundColor Green
            Write-Host "Puerto: 5432" -ForegroundColor White
            Write-Host "Usuario: postgres" -ForegroundColor White
            Write-Host "Base de datos: sgm_maintenance" -ForegroundColor White
        } else {
            Write-Host "✗ Error iniciando PostgreSQL" -ForegroundColor Red
        }
    }
} else {
    Write-Host "✗ PostgreSQL no encontrado. Ejecuta primero: .\setup-postgresql-portable.ps1" -ForegroundColor Red
}
