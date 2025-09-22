@echo off
echo ========================================
echo Deteniendo PostgreSQL Portable
echo ========================================
echo.

cd postgresql-portable

if exist "bin\pg_ctl.exe" (
    echo Deteniendo PostgreSQL...
    bin\pg_ctl.exe -D data stop
    if %errorlevel% equ 0 (
        echo ✓ PostgreSQL detenido correctamente
    ) else (
        echo ✗ Error deteniendo PostgreSQL
    )
) else (
    echo ✗ PostgreSQL no encontrado
)

echo.
pause
