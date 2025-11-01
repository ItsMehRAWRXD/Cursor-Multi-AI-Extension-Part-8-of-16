@echo off
echo Compiling C++ Ollama wrapper...

REM Try portable clang first
if exist "\portable-toolchains\clang-portable\bin\clang++.exe" (
    "\portable-toolchains\clang-portable\bin\clang++.exe" -O2 -static ollama-wrapper.cpp -o ollama.exe -lwininet
    goto :done
)

REM Try system compilers
where cl >nul 2>&1
if %ERRORLEVEL%==0 (
    cl /O2 /MT ollama-wrapper.cpp /Fe:ollama.exe wininet.lib
    goto :done
)

where gcc >nul 2>&1
if %ERRORLEVEL%==0 (
    gcc -O2 -static ollama-wrapper.cpp -o ollama.exe -lwininet -lstdc++
    goto :done
)

echo No compiler found. Install Visual Studio, MinGW, or portable clang.

:done
if exist ollama.exe (
    echo Success! ollama.exe created
) else (
    echo Compilation failed
)
pause