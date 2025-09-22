@echo off
echo Iniciando Backend y Frontend...

echo.
echo Iniciando Backend en puerto 3001...
start "Backend" cmd /k "cd apps\backend && pnpm dev"

echo.
echo Esperando 5 segundos...
timeout /t 5 /nobreak > nul

echo.
echo Iniciando Frontend en puerto 3000...
start "Frontend" cmd /k "cd apps\frontend && pnpm dev"

echo.
echo ✅ Ambos servicios iniciados!
echo.
echo Backend: http://localhost:3001
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:3001/api/docs
echo.
pause
