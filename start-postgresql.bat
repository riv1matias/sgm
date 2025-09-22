@echo off
echo ========================================
echo Iniciando PostgreSQL Portable
echo ========================================
echo.

cd postgresql-portable

if exist "bin\pg_ctl.exe" (
    echo Iniciando PostgreSQL...
    bin\pg_ctl.exe -D data start
    if %errorlevel% equ 0 (
        echo ✓ PostgreSQL iniciado correctamente
        echo Puerto: 5432
        echo Usuario: postgres
        echo Base de datos: sgm_maintenance
    ) else (
        echo ✗ Error iniciando PostgreSQL
    )
) else (
    echo ✗ PostgreSQL no encontrado
    echo Ejecuta primero: config-postgresql.bat
)

echo.
pause
