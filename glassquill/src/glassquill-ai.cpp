#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <windowsx.h>
#include <dwmapi.h>
#include <wininet.h>
#include <shellapi.h>
#include <fstream>
#include <sstream>
#include <vector>
#include <string>
#include <math.h>
#include <GL/gl.h>

#pragma comment(lib, "user32.lib")
#pragma comment(lib, "gdi32.lib")
#pragma comment(lib, "opengl32.lib")
#pragma comment(lib, "dwmapi.lib")
#pragma comment(lib, "wininet.lib")
#pragma comment(lib, "shell32.lib")

/* MULTI-AI WRAPPER */
class MultiAIWrapper {
    std::string httpPost(const std::string& host, int port, const std::string& path, const std::string& data) {
        HINTERNET hI = InternetOpenA("GQ", INTERNET_OPEN_TYPE_DIRECT, NULL, NULL, 0);
        if (!hI) return "[err]";
        HINTERNET hC = InternetConnectA(hI, host.c_str(), port, NULL, NULL, INTERNET_SERVICE_HTTP, 0, 0);
        if (!hC) { InternetCloseHandle(hI); return "[err]"; }
        HINTERNET hR = HttpOpenRequestA(hC, "POST", path.c_str(), NULL, NULL, NULL, 0, 0);
        if (!hR) { InternetCloseHandle(hC); InternetCloseHandle(hI); return "[err]"; }
        const char* h = "Content-Type: application/json\r\n";
        HttpSendRequestA(hR, h, strlen(h), (LPVOID)data.c_str(), data.length());
        std::string r; char b[4096]; DWORD n;
        while (InternetReadFile(hR, b, sizeof(b), &n) && n > 0) r.append(b, n);
        InternetCloseHandle(hR); InternetCloseHandle(hC); InternetCloseHandle(hI);
        return r;
    }
public:
    std::string gen(const std::string& prompt) {
        std::ostringstream j; j << "{\"prompt\":\"";
        for (char c : prompt) { if (c == '\"') j << "\\\""; else if (c == '\\n') j << "\\n"; else j << c; }
        j << "\",\"ai\":\"amazonq\"}";
        std::string r = httpPost("localhost", 3003, "/api/ask", j.str());
        OutputDebugStringA(("MultiAI response: " + r).c_str());
        if (r != "[err]" && r.find("\"response\"") != std::string::npos) {
            size_t p = r.find("\"response\":\"");
            p += 12; size_t e = p; while (e < r.length() && r[e] != '\"') e++;
            return r.substr(p, e - p);
        }
        j.str(""); j << "{\"model\":\"qwen2.5-coder:7b\",\"prompt\":\"";
        for (char c : prompt) { if (c == '\"') j << "\\\""; else if (c == '\\n') j << "\\n"; else j << c; }
        j << "\",\"stream\":false}";
        r = httpPost("localhost", 11434, "/api/generate", j.str());
        OutputDebugStringA(("Ollama response: " + r).c_str());
        if (r.find("\"response\":\"") != std::string::npos) {
            size_t p = r.find("\"response\":\"");
            p += 12; size_t e = p; while (e < r.length() && r[e] != '\"') e++;
            return r.substr(p, e - p);
        }
        return r;
    }
};

static MultiAIWrapper gAI;
static bool gAIBusy = false;
static HWND gWnd = nullptr;
static HDC gDC = nullptr;
static HGLRC gRC = nullptr;
static int gW = 960, gH = 640;
static BYTE gAlpha = 210;
static bool gRun = true;
static RECT gEditor = {60,110,900,610};
static bool gFocus = false;
static std::wstring gBuf;
static size_t gCaret = 0;
static GLuint gTex = 0;

static const uint8_t FONT[96][8] = {{0,0,0,0,0,0,0,0},{0x04,0x04,0x04,0x04,0x04,0,0x04,0}};

void InitGL(HWND h) {
    PIXELFORMATDESCRIPTOR pfd = {sizeof(pfd),1,PFD_DRAW_TO_WINDOW|PFD_SUPPORT_OPENGL|PFD_DOUBLEBUFFER,PFD_TYPE_RGBA,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,PFD_MAIN_PLANE,0,0,0,0};
    gDC = GetDC(h); int pf = ChoosePixelFormat(gDC, &pfd); SetPixelFormat(gDC, pf, &pfd);
    gRC = wglCreateContext(gDC); wglMakeCurrent(gDC, gRC);
    glDisable(GL_DEPTH_TEST); glEnable(GL_BLEND); glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
}

void DrawText(int x, int y, const std::wstring& txt) {
    HDC dc = GetDC(gWnd);
    SetBkMode(dc, TRANSPARENT);
    SetTextColor(dc, RGB(255,255,255));
    TextOutW(dc, x, y, txt.c_str(), txt.length());
    ReleaseDC(gWnd, dc);
}

void Render() {
    glViewport(0,0,gW,gH); glMatrixMode(GL_PROJECTION); glLoadIdentity(); glOrtho(0,gW,gH,0,-1,1);
    glMatrixMode(GL_MODELVIEW); glLoadIdentity(); glClearColor(0,0,0,0); glClear(GL_COLOR_BUFFER_BIT);
    
    glColor4f(0.1f,0.1f,0.15f,0.6f);
    glBegin(GL_TRIANGLE_FAN);
    glVertex2f((float)gEditor.left,(float)gEditor.top);
    glVertex2f((float)gEditor.right,(float)gEditor.top);
    glVertex2f((float)gEditor.right,(float)gEditor.bottom);
    glVertex2f((float)gEditor.left,(float)gEditor.bottom);
    glEnd();
    
    SwapBuffers(gDC);
    DrawText(gEditor.left+10, gEditor.top+10, gBuf);
}

LRESULT CALLBACK WndProc(HWND h, UINT m, WPARAM w, LPARAM l) {
    switch(m) {
    case WM_SIZE: gW=LOWORD(l); gH=HIWORD(l); return 0;
    case WM_LBUTTONDOWN: if(GET_X_LPARAM(l)>=gEditor.left&&GET_X_LPARAM(l)<gEditor.right&&GET_Y_LPARAM(l)>=gEditor.top&&GET_Y_LPARAM(l)<gEditor.bottom) {gFocus=true; gCaret=gBuf.size();} return 0;
    case WM_KEYDOWN:
        if(w==VK_ESCAPE) {PostQuitMessage(0); return 0;}
        if(w==VK_SPACE&&(GetKeyState(VK_CONTROL)&0x8000)&&!(GetKeyState(VK_SHIFT)&0x8000)) {
            if(gAIBusy) {MessageBoxA(h,"AI busy","Info",MB_OK); return 0;}
            gAIBusy=true;
            std::string u; for(wchar_t c:gBuf) if(c<128) u+=char(c);
            std::string p="Complete this code:\n"+u;
            OutputDebugStringA(("Sending prompt: " + p).c_str());
            std::string r=gAI.gen(p);
            OutputDebugStringA(("Got response: " + r).c_str());
            if(!r.empty() && r!="[err]") {
                gBuf.clear();
                for(char x:r) if(x>=32||x=='\n') gBuf.push_back(wchar_t(x));
                gCaret=gBuf.size();
                MessageBoxA(h,"AI completed","Success",MB_OK);
            } else {
                MessageBoxA(h,"AI failed - check server","Error",MB_OK);
            }
            gAIBusy=false; return 0;
        }
        if(w==VK_SPACE&&(GetKeyState(VK_CONTROL)&0x8000)&&(GetKeyState(VK_SHIFT)&0x8000)) {
            std::string u; for(wchar_t c:gBuf) if(c<128) u+=char(c);
            std::string q="Complete+code+JSON+actions:"+u;
            ShellExecuteA(NULL,"open",("https://www.google.com/search?q="+q).c_str(),NULL,NULL,SW_SHOW);
            MessageBoxA(h,"Google opened. Copy JSON, press Ctrl+V","Google AI",MB_OK);
            return 0;
        }
        if(w=='V'&&(GetKeyState(VK_CONTROL)&0x8000)) {
            if(IsClipboardFormatAvailable(CF_TEXT)) {
                OpenClipboard(h); HANDLE d=GetClipboardData(CF_TEXT);
                if(d) { char* s=(char*)GlobalLock(d); if(s) {
                    std::string j(s); GlobalUnlock(d);
                    size_t c=j.find("\"content\":\""); if(c!=std::string::npos) {
                        c+=11; size_t e=j.find("\"",c); if(e!=std::string::npos) {
                            gBuf.clear(); for(char x:j.substr(c,e-c)) gBuf.push_back(wchar_t(x)); gCaret=gBuf.size();
                        }
                    }
                }}
                CloseClipboard();
            }
            return 0;
        }
        if(w==VK_BACK&&gCaret>0&&!gBuf.empty()) {gBuf.erase(gBuf.begin()+(gCaret-1)); --gCaret; return 0;}
        return 0;
    case WM_CHAR: {
        wchar_t c=(wchar_t)w;
        if(c>=32&&c<127) {gBuf.insert(gBuf.begin()+gCaret,c); ++gCaret;}
        else if(c==L'\r') {gBuf.insert(gBuf.begin()+gCaret,L'\n'); ++gCaret;}
        return 0;
    }
    case WM_DESTROY: PostQuitMessage(0); return 0;
    }
    return DefWindowProcW(h,m,w,l);
}

int APIENTRY wWinMain(HINSTANCE hI, HINSTANCE, LPWSTR, int nS) {
    WNDCLASSEXW wc={sizeof(wc),CS_HREDRAW|CS_VREDRAW|CS_OWNDC,WndProc,0,0,hI,NULL,LoadCursor(NULL,IDC_ARROW),NULL,NULL,L"GQ",NULL};
    RegisterClassExW(&wc);
    gWnd=CreateWindowExW(WS_EX_LAYERED,wc.lpszClassName,L"GlassQuill",WS_POPUP,120,120,gW,gH,NULL,NULL,hI,NULL);
    MARGINS m={-1}; DwmExtendFrameIntoClientArea(gWnd,&m);
    InitGL(gWnd); SetLayeredWindowAttributes(gWnd,0,gAlpha,LWA_ALPHA);
    ShowWindow(gWnd,nS); UpdateWindow(gWnd);
    gFocus=true; gCaret=0;
    MSG msg; while(gRun) { while(PeekMessageW(&msg,NULL,0,0,PM_REMOVE)) { if(msg.message==WM_QUIT) {gRun=false; break;} TranslateMessage(&msg); DispatchMessageW(&msg); } Render(); Sleep(1); }
    return 0;
}
