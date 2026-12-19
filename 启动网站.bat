@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "PY=C:\Users\Zejia\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
if not exist "%PY%" set "PY=python"

echo.
echo  一绳一海 · 舟山渔绳结数字学堂
echo  ----------------------------------------
echo  正在启动本地网站：http://127.0.0.1:8080/
echo  保持服务窗口打开；关闭服务窗口即可停止网站。
echo.

start "一绳一海本地服务" "%PY%" -m http.server 8080 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8080/"
