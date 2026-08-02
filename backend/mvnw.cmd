@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script
@REM Downloads Maven if not present, then runs it
@REM ----------------------------------------------------------------------------

@echo off
setlocal

set MAVEN_VERSION=3.9.8
set MAVEN_URL=https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\apache-maven-%MAVEN_VERSION%
set MAVEN_CMD=%MAVEN_HOME%\bin\mvn.cmd

if exist "%MAVEN_CMD%" goto runMaven

echo Maven not found locally. Downloading Maven %MAVEN_VERSION%...
if not exist "%USERPROFILE%\.m2\wrapper" mkdir "%USERPROFILE%\.m2\wrapper"
set MAVEN_ZIP=%TEMP%\maven-%MAVEN_VERSION%.zip

powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%MAVEN_URL%' -OutFile '%MAVEN_ZIP%'"
if errorlevel 1 (
    echo ERROR: Failed to download Maven.
    echo Please install Maven 3.8+ manually: https://maven.apache.org/download.cgi
    echo Then run: mvn spring-boot:run
    exit /b 1
)

echo Extracting Maven...
powershell -Command "Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%USERPROFILE%\.m2\wrapper' -Force"
del "%MAVEN_ZIP%" 2>nul

if not exist "%MAVEN_CMD%" (
    echo ERROR: Maven extraction failed. Please install Maven manually.
    exit /b 1
)
echo Maven %MAVEN_VERSION% installed successfully.

:runMaven
"%MAVEN_CMD%" %*
