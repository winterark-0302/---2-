@echo off
chcp 65001 >nul
echo =========================================
echo Restoring SafeK Launcher and Protocol
echo =========================================

echo [1/2] Creating Desktop Shortcut...
powershell -Command "$WshShell = New-Object -comObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%USERPROFILE%\Desktop\SafeK 온라인 실행.lnk'); $Shortcut.TargetPath = '%~dp0..\Start_SafeK.bat'; $Shortcut.WorkingDirectory = '%~dp0..\'; $Shortcut.IconLocation = '%~dp0safek_icon.ico'; $Shortcut.Save();"

echo [2/2] Registering safek:// URL Protocol...
powershell -Command "New-Item -Path 'HKCU:\Software\Classes\safek' -Force | Out-Null; Set-ItemProperty -Path 'HKCU:\Software\Classes\safek' -Name '(default)' -Value 'URL:SafeK Protocol'; Set-ItemProperty -Path 'HKCU:\Software\Classes\safek' -Name 'URL Protocol' -Value ''; New-Item -Path 'HKCU:\Software\Classes\safek\shell\open\command' -Force | Out-Null; Set-ItemProperty -Path 'HKCU:\Software\Classes\safek\shell\open\command' -Name '(default)' -Value \"`\"%~dp0..\Start_SafeK.bat`\" `\"`%1`\"\""

echo.
echo Restore Complete! 
echo Make sure do not move the folder again after running this.
pause
