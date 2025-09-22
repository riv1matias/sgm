@echo off
echo ========================================
echo Configuracion de PostgreSQL Portable
echo ========================================
echo.

cd postgresql-portable

echo Verificando instalacion de PostgreSQL...
if exist "bin\initdb.exe" (
    echo ✓ PostgreSQL encontrado
    echo.
    
    echo Creando directorio de datos...
    if not exist "data" mkdir data
    echo ✓ Directorio de datos creado
    echo.
    
    echo Inicializando base de datos...
    bin\initdb.exe -D data -U postgres --auth-local=trust --auth-host=md5
    if %errorlevel% equ 0 (
        echo ✓ Base de datos inicializada
        echo.
        
        echo Iniciando PostgreSQL...
        bin\pg_ctl.exe -D data start
        timeout /t 3 /nobreak >nul
        
        echo Creando base de datos sgm_maintenance...
        bin\psql.exe -U postgres -c "CREATE DATABASE sgm_maintenance;"
        if %errorlevel% equ 0 (
            echo ✓ Base de datos sgm_maintenance creada
            echo.
            echo 🎉 PostgreSQL Portable configurado correctamente!
            echo.
            echo Para iniciar PostgreSQL: bin\pg_ctl.exe -D data start
            echo Para detener PostgreSQL: bin\pg_ctl.exe -D data stop
            echo.
        ) else (
            echo ✗ Error creando base de datos
        )
        
        echo Deteniendo PostgreSQL...
        bin\pg_ctl.exe -D data stop
    ) else (
        echo ✗ Error inicializando base de datos
    )
) else (
    echo ✗ PostgreSQL no encontrado
    echo.
    echo Por favor:
    echo 1. Descarga PostgreSQL desde: https://www.postgresql.org/download/windows/
    echo 2. Extrae el contenido en la carpeta postgresql-portable
    echo 3. Ejecuta este script nuevamente
)

echo.
pause
