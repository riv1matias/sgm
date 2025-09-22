@echo off
echo ========================================
echo Configuracion de PostgreSQL Portable
echo ========================================
echo.

echo Descargando PostgreSQL Portable...
echo.

REM Crear directorio para PostgreSQL
if not exist "postgresql-portable" mkdir postgresql-portable
cd postgresql-portable

echo Descargando desde: https://get.enterprisedb.com/postgresql/postgresql-16.1-1-windows-x64-binaries.zip
echo.
echo Por favor descarga manualmente PostgreSQL desde:
echo https://www.postgresql.org/download/windows/
echo.
echo O usa esta version portable:
echo https://get.enterprisedb.com/postgresql/postgresql-16.1-1-windows-x64-binaries.zip
echo.
echo Una vez descargado, extrae el contenido en la carpeta postgresql-portable
echo.
pause
