@echo off
echo ==========================================
echo   BookFinder - CodeSandbox Preparation
echo ==========================================
echo.

echo 1. Creating project archive...
powershell Compress-Archive -Path "." -DestinationPath "bookfinder-codesandbox.zip" -Force

echo 2. Project files ready for CodeSandbox upload!
echo.
echo Next steps:
echo - Go to https://codesandbox.io
echo - Click "Create Sandbox"
echo - Select "Import Project"
echo - Upload the bookfinder-codesandbox.zip file
echo.
echo Your BookFinder app will be live in minutes!
echo.
pause