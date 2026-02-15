@echo off
REM Generate manifest.txt for hero carousel images
REM This script lists all image files in the hero-photos directory

cd /d "%~dp0"

REM Remove old manifest if it exists
if exist manifest.txt del manifest.txt

REM Find all image files and add them to manifest.txt
dir /b *.jpg *.jpeg *.png *.webp *.gif 2>nul > manifest.txt

echo Manifest generated!
type manifest.txt
pause
