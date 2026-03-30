@echo off
setlocal enabledelayedexpansion
set MAX_RETRIES=30
set RETRY_DELAY=5
set COUNT=0

:WAIT_FOR_WEBSERVER_READY
echo Checking webserver WSDL endpoint status (!COUNT!/!MAX_RETRIES!)...

REM Clean up any previous files
if exist http_code.txt del http_code.txt
if exist webserver_response.xml del webserver_response.xml

REM Make the request and capture both response and HTTP code
curl -s -w "%%{http_code}" -o webserver_response.xml http://webserver/develop/admin/sysconf/sysconf.asmx?wsdl > http_code.txt 2>&1

REM Check if the file was created
if not exist http_code.txt (
    echo ERROR: Failed to create HTTP response code file
    set HTTP_CODE=000
    goto RETRY_LOGIC
)

REM Read the HTTP code and trim any whitespace
set /p HTTP_CODE=<http_code.txt
set HTTP_CODE=!HTTP_CODE: =!

REM Validate HTTP_CODE is numeric and not empty
if "!HTTP_CODE!"=="" (
    echo ERROR: HTTP response code is empty
    set HTTP_CODE=000
    goto RETRY_LOGIC
)

echo HTTP Response Code: !HTTP_CODE!

REM Check for success cases
if "!HTTP_CODE!"=="200" (
    echo Webserver WSDL endpoint is responding correctly.
    goto END
)

if "!HTTP_CODE!"=="401" (
    echo Webserver WSDL endpoint is responding with authentication challenge - this is acceptable.
    goto END
)

:RETRY_LOGIC
if "!HTTP_CODE!"=="500" (
    echo Webserver returned 500 error, retrying...
) else (
    echo Webserver returned !HTTP_CODE!, retrying...
)

ping -n !RETRY_DELAY! 127.0.0.1 >nul
set /a COUNT+=1
if !COUNT! LSS !MAX_RETRIES! (
    goto WAIT_FOR_WEBSERVER_READY
) else (
    echo ERROR: Timeout waiting for webserver WSDL endpoint to be ready after !MAX_RETRIES! attempts.
    echo Last HTTP code: !HTTP_CODE!
    if exist webserver_response.xml (
        echo Last response:
        type webserver_response.xml
    ) else (
        echo No response file was created.
    )
    exit /b 1
)

:END
echo Webserver WSDL endpoint is ready.
exit /b 0 