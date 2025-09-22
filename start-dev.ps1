Write-Host "🚀 Iniciando Backend y Frontend..." -ForegroundColor Green

Write-Host "`n📡 Iniciando Backend en puerto 3001..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd apps\backend; pnpm dev"

Write-Host "`n⏳ Esperando 5 segundos..." -ForegroundColor Cyan
Start-Sleep -Seconds 5

Write-Host "`n🌐 Iniciando Frontend en puerto 3000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd apps\frontend; pnpm dev"

Write-Host "`n✅ Ambos servicios iniciados!" -ForegroundColor Green
Write-Host "`n🔗 URLs disponibles:" -ForegroundColor Cyan
Write-Host "   Backend: http://localhost:3001" -ForegroundColor White
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   API Docs: http://localhost:3001/api/docs" -ForegroundColor White

Write-Host "`n⏸️  Presiona cualquier tecla para continuar..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
