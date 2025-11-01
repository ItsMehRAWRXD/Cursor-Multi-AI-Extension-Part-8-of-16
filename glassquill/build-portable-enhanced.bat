@echo off
echo GlassQuill VS 2026 Enhanced Build with Portable Toolchains
echo ===========================================================
echo.

REM Search for portable toolchains
echo Searching for portable toolchains...

REM Check common portable locations
set PORTABLE_PATHS=D:\portable-toolchains D:\tools D:\portable D:\dev-tools D:\compilers

for %%p in (%PORTABLE_PATHS%) do (
    if exist "%%p" (
        echo ✓ Found portable directory: %%p
        echo   Scanning for compilers...
        
        REM Look for portable Visual Studio
        for /d %%v in ("%%p\*\*") do (
            if exist "%%v\VC\Auxiliary\Build\vcvars64.bat" (
                echo   ✓ Found portable VS: %%v
                set VS_PATH=%%v
                goto :build_with_portable_vs
            )
        )
        
        REM Look for portable MinGW
        for /d %%m in ("%%p\*\*") do (
            if exist "%%m\bin\g++.exe" (
                echo   ✓ Found portable MinGW: %%m
                set MINGW_PATH=%%m
                goto :build_with_portable_mingw
            )
        )
        
        REM Look for portable Clang
        for /d %%c in ("%%p\*\*") do (
            if exist "%%c\bin\clang++.exe" (
                echo   ✓ Found portable Clang: %%c
                set CLANG_PATH=%%c
                goto :build_with_portable_clang
            )
        )
    )
)

REM If no portable toolchains found, check if any are in PATH
echo Checking PATH for available compilers...
where g++.exe >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✓ g++.exe found in PATH
    goto :build_with_path_gcc
)

where clang++.exe >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✓ clang++.exe found in PATH
    goto :build_with_path_clang
)

echo ❌ No portable toolchains found!
echo.
echo Please ensure you have portable toolchains in one of these locations:
echo • D:\portable-toolchains\
echo • D:\tools\
echo • D:\portable\
echo • D:\dev-tools\
echo • D:\compilers\
echo.
pause
exit /b 1

:build_with_portable_vs
echo.
echo 🚀 Building with portable Visual Studio at: %VS_PATH%
call "%VS_PATH%\VC\Auxiliary\Build\vcvars64.bat"
set CXXFLAGS=/std:c++17 /O2 /GL /EHsc /DWIN32_LEAN_AND_MEAN /DUNICODE /D_UNICODE /permissive- /W3 /arch:AVX2
set LIBS=user32.lib gdi32.lib opengl32.lib dwmapi.lib ws2_32.lib
goto :compile_enhanced

:build_with_portable_mingw
echo.
echo 🚀 Building with portable MinGW at: %MINGW_PATH%
set PATH=%MINGW_PATH%\bin;%PATH%
set CXXFLAGS=-std=c++17 -O3 -march=native -mtune=native -Wall -Wextra -DWIN32_LEAN_AND_MEAN -DUNICODE -D_UNICODE -mavx2
set LIBS=-luser32 -lgdi32 -lopengl32 -ldwmapi -lws2_32
g++.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% -o GlassQuill-VS2026-Enhanced.exe
goto :check_enhanced_result

:build_with_portable_clang
echo.
echo 🚀 Building with portable Clang at: %CLANG_PATH%
set PATH=%CLANG_PATH%\bin;%PATH%
set CXXFLAGS=-std=c++17 -O3 -march=native -mtune=native -Wall -Wextra -DWIN32_LEAN_AND_MEAN -DUNICODE -D_UNICODE -mavx2
set LIBS=-luser32 -lgdi32 -lopengl32 -ldwmapi -lws2_32
clang++.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% -o GlassQuill-VS2026-Enhanced.exe
goto :check_enhanced_result

:build_with_path_gcc
echo.
echo 🚀 Building with system GCC...
set CXXFLAGS=-std=c++17 -O3 -march=native -mtune=native -Wall -Wextra -DWIN32_LEAN_AND_MEAN -DUNICODE -D_UNICODE -mavx2
set LIBS=-luser32 -lgdi32 -lopengl32 -ldwmapi -lws2_32
g++.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% -o GlassQuill-VS2026-Enhanced.exe
goto :check_enhanced_result

:build_with_path_clang
echo.
echo 🚀 Building with system Clang...
set CXXFLAGS=-std=c++17 -O3 -march=native -mtune=native -Wall -Wextra -DWIN32_LEAN_AND_MEAN -DUNICODE -D_UNICODE -mavx2
set LIBS=-luser32 -lgdi32 -lopengl32 -ldwmapi -lws2_32
clang++.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% -o GlassQuill-VS2026-Enhanced.exe
goto :check_enhanced_result

:compile_enhanced
echo Compiling with enhanced flags: %CXXFLAGS%
cl.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% /Fe:GlassQuill-VS2026-Enhanced.exe

:check_enhanced_result
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ GlassQuill VS 2026 Enhanced Edition built successfully!
    echo.
    echo 🎯 Enhanced Features:
    echo • AI-Powered Development Assistant
    echo • Modern Fluent UI Design  
    echo • Enhanced Performance Monitoring (60+ FPS)
    echo • VS 2026 Compatibility Layer
    echo • Advanced Text Rendering with Anti-aliasing
    echo • Real-time AI Suggestions
    echo • Adaptive Paste Technology
    echo • AI-Assisted Debugging
    echo • Chameleon Effects (Unique!)
    echo • Transparency Controls
    echo • Multi-tab Editor
    echo • Syntax Highlighting
    echo • File Explorer Integration
    echo • Portable Toolchain Support
    echo • Optimized for Native CPU (AVX2)
    echo • Enhanced Memory Management
    echo • Advanced Error Handling
    echo.
    echo 🚀 Ready to run: GlassQuill-VS2026-Enhanced.exe
    echo.
    echo This is now the ultimate VS 2026-compatible IDE with portable toolchain support!
    echo.
    
    REM Create a launcher script
    echo @echo off > launch-enhanced.bat
    echo echo Starting GlassQuill VS 2026 Enhanced Edition... >> launch-enhanced.bat
    echo GlassQuill-VS2026-Enhanced.exe >> launch-enhanced.bat
    echo Created launcher: launch-enhanced.bat
    echo.
    
) else (
    echo.
    echo ❌ Build failed! Check for errors above.
    echo.
    echo 💡 Tips for portable toolchains:
    echo • Ensure OpenGL libraries are available
    echo • Check that Windows SDK headers are accessible
    echo • Verify source file exists: src\glassquill-vs2026.cpp
    echo • Try running from the toolchain directory
    echo.
)

pause
