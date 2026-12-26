@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   VoltArc Energy B2B 行业标杆独立站 (本地全栈 Node + SQLite)
echo ============================================================
node scripts/build.mjs
echo.
echo [就绪] 浏览器打开: http://localhost:8090
echo [看板] 询盘归因台: http://localhost:8090/admin-demo/
echo.
start "" "http://localhost:8090"
node server/index.mjs
