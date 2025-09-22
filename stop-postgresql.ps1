# ========================================
# Script para detener PostgreSQL Portable
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Deteniendo PostgreSQL Portable" -ForegroundColor Cyan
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
    
    Write-Host "Deteniendo PostgreSQL..." -ForegroundColor Yellow
    & $pgctlPath -D $dataDir stop
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ PostgreSQL detenido correctamente" -ForegroundColor Green
    } else {
        Write-Host "✗ Error deteniendo PostgreSQL" -ForegroundColor Red
    }
} else {
    Write-Host "✗ PostgreSQL no encontrado" -ForegroundColor Red
}
