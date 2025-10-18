@echo off
echo.
echo ========================================
echo   DENTAL PRIME - Build de Producao
echo ========================================
echo.
echo Criando build de producao...
echo.
cd /d "%~dp0"
npm run build
echo.
echo Build concluido!
echo.
pause
