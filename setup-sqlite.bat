@echo off
echo ========================================
echo Configuracion de SQLite + DB Browser
echo ========================================
echo.

echo Creando archivo .env para el backend...
echo DATABASE_URL="file:../../dev.db" > apps\backend\.env
echo JWT_SECRET="sgm-maintenance-system-super-secret-key-2024" >> apps\backend\.env
echo JWT_EXPIRES_IN="24h" >> apps\backend\.env
echo NODE_ENV="development" >> apps\backend\.env
echo PORT=3001 >> apps\backend\.env
echo API_PREFIX="api" >> apps\backend\.env
echo CORS_ORIGIN="http://localhost:3000" >> apps\backend\.env
echo ✓ Archivo .env creado

echo.
echo Generando cliente de Prisma...
cd packages\database
call pnpm generate
if %errorlevel% equ 0 (
    echo ✓ Cliente de Prisma generado
) else (
    echo ✗ Error generando cliente de Prisma
)

echo.
echo Ejecutando migraciones...
call pnpm migrate:dev
if %errorlevel% equ 0 (
    echo ✓ Migraciones ejecutadas
) else (
    echo ✗ Error ejecutando migraciones
)

echo.
echo Sembrando datos iniciales...
call pnpm seed
if %errorlevel% equ 0 (
    echo ✓ Datos iniciales sembrados
) else (
    echo ✗ Error sembrando datos
)

cd ..\..

echo.
echo 🎉 SQLite configurado correctamente!
echo.
echo Base de datos: dev.db
echo Para ver la base de datos, descarga DB Browser for SQLite:
echo https://sqlitebrowser.org/dl/
echo.
echo Una vez descargado, abre el archivo: dev.db
echo.

pause
