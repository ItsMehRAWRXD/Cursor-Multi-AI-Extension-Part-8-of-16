class DebugPanel {
    constructor() {
        this.breakpoints = new Map();
        this.variables = new Map();
        this.callStack = [];
        this.isDebugging = false;
    }

    addBreakpoint(file, line) {
        const key = `${file}:${line}`;
        this.breakpoints.set(key, { file, line, enabled: true });
        this.renderBreakpoints();
    }

    removeBreakpoint(file, line) {
        const key = `${file}:${line}`;
        this.breakpoints.delete(key);
        this.renderBreakpoints();
    }

    toggleBreakpoint(file, line) {
        const key = `${file}:${line}`;
        const bp = this.breakpoints.get(key);
        if (bp) {
            bp.enabled = !bp.enabled;
            this.renderBreakpoints();
        }
    }

    async startDebugging(config) {
        this.isDebugging = true;
        try {
            const response = await fetch('/api/debug/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config)
            });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async stopDebugging() {
        this.isDebugging = false;
        try {
            const response = await fetch('/api/debug/stop', { method: 'POST' });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async stepOver() {
        try {
            const response = await fetch('/api/debug/step-over', { method: 'POST' });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async stepInto() {
        try {
            const response = await fetch('/api/debug/step-into', { method: 'POST' });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async stepOut() {
        try {
            const response = await fetch('/api/debug/step-out', { method: 'POST' });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async continue() {
        try {
            const response = await fetch('/api/debug/continue', { method: 'POST' });
            return response.json();
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    renderBreakpoints() {
        const container = document.getElementById('breakpoints-list');
        if (!container) return;

        container.innerHTML = Array.from(this.breakpoints.values()).map(bp => `
            <div class="breakpoint-item ${bp.enabled ? 'enabled' : 'disabled'}">
                <input type="checkbox" ${bp.enabled ? 'checked' : ''} onchange="debugPanel.toggleBreakpoint('${bp.file}', ${bp.line})">
                <span class="bp-location">${bp.file}:${bp.line}</span>
                <button onclick="debugPanel.removeBreakpoint('${bp.file}', ${bp.line})">Remove</button>
            </div>
        `).join('');
    }

    render() {
        return `
            <div class="debug-panel">
                <div class="debug-toolbar">
                    <button onclick="debugPanel.startDebugging()" ${this.isDebugging ? 'disabled' : ''}>Start</button>
                    <button onclick="debugPanel.stopDebugging()" ${!this.isDebugging ? 'disabled' : ''}>Stop</button>
                    <button onclick="debugPanel.stepOver()" ${!this.isDebugging ? 'disabled' : ''}>Step Over</button>
                    <button onclick="debugPanel.stepInto()" ${!this.isDebugging ? 'disabled' : ''}>Step Into</button>
                    <button onclick="debugPanel.stepOut()" ${!this.isDebugging ? 'disabled' : ''}>Step Out</button>
                    <button onclick="debugPanel.continue()" ${!this.isDebugging ? 'disabled' : ''}>Continue</button>
                </div>
                <div class="debug-sections">
                    <div class="debug-section">
                        <h4>Breakpoints</h4>
                        <div id="breakpoints-list"></div>
                    </div>
                    <div class="debug-section">
                        <h4>Variables</h4>
                        <div id="variables-list"></div>
                    </div>
                    <div class="debug-section">
                        <h4>Call Stack</h4>
                        <div id="call-stack-list"></div>
                    </div>
                </div>
            </div>
        `;
    }
}

const debugPanel = new DebugPanel();
