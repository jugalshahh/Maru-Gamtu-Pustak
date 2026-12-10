@echo off
cd /d "%~dp0"
echo.
echo  Deploying "Maru Gamtu Pustak" to Vercel...
echo  The first time, a browser opens so you can log in to Vercel.
echo.
call npx --yes vercel@latest --prod --yes
echo.
echo  Done! Your live link is the "Production:" address above.
pause
