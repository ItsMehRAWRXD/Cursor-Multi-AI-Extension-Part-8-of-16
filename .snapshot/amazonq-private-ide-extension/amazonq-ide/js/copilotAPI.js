class CopilotAPI {
    constructor(ide) {
        this.ide = ide;
    }

    terminal = {
        create: (shell = 'powershell') => this.ide.terminalManager.createTerminal(shell),
        split: () => this.ide.terminalManager.splitTerminal(),
        switch: (id) => this.ide.terminalManager.switchTerminal(id),
        close: (id) => this.ide.terminalManager.closeTerminal(id),
        changeShell: (shell) => this.ide.terminalManager.changeShell(shell),
        getActive: () => this.ide.terminalManager.getActiveTerminal(),
        clear: () => this.ide.terminalManager.clear(),
        execute: async (command, shell = 'powershell') => {
            const response = await fetch('/api/terminal/execute', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ command, shell })
            });
            return response.json();
        }
    };

    file = {
        open: (path) => this.ide.openFile(path),
        save: () => this.ide.saveCurrentFile(),
        saveAll: () => this.ide.saveAllFiles(),
        create: () => this.ide.createNewFile(),
        close: () => this.ide.closeCurrentFile(),
        markDirty: (path) => this.ide.markFileAsDirty(path)
    };

    editor = {
        getActive: () => this.ide.editorManager.getActiveEditor(),
        format: () => this.ide.formatDocument(),
        goToLine: (line) => this.ide.goToLine(line)
    };

    search = {
        show: () => this.ide.showSearch(),
        inFiles: (query, options) => this.ide.searchManager.searchInFiles(query, options),
        replace: (query, replacement, options) => this.ide.searchManager.replaceInFiles(query, replacement, options)
    };

    git = {
        status: () => this.ide.gitManager.getStatus(),
        stage: (file) => this.ide.gitManager.stage(file),
        unstage: (file) => this.ide.gitManager.unstage(file),
        commit: (message, author) => this.ide.gitManager.commit(message, author),
        branches: () => this.ide.gitManager.getBranches(),
        createBranch: (name) => this.ide.gitManager.createBranch(name),
        switchBranch: (name) => this.ide.gitManager.switchBranch(name),
        history: (limit) => this.ide.gitManager.getHistory(limit)
    };

    ai = {
        explain: () => this.ide.explainSelectedCode(),
        optimize: () => this.ide.optimizeSelectedCode(),
        generateTests: () => this.ide.generateTests()
    };

    layout = {
        toggleSidebar: () => this.ide.toggleSidebar(),
        toggleTerminal: () => this.ide.toggleTerminal(),
        switchPanel: (panel) => this.ide.layoutManager.switchSidebarPanel(panel)
    };

    notify = {
        success: (msg) => this.ide.showSuccess(msg),
        error: (msg) => this.ide.showError(msg),
        info: (msg) => this.ide.showInfo(msg)
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CopilotAPI;
}
