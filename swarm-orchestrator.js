/**
 * SwarmOrchestrator - Main coordinator for the agentic IDE swarm
 * Integrates AgentWrapper, SwarmAnalytics, and conversation storage
 */

const AgentWrapper = require('./agent-wrapper');
const SwarmAnalytics = require('./swarm-analytics');

class SwarmOrchestrator {
    constructor() {
        this.agents = new Map();
        this.analytics = SwarmAnalytics.getInstance();
        this.glyphRenderer = null;
        this.syncVisualizer = null;

        // Initialize BigDaddyG agent
        this.initializeBigDaddyG();

        // Start periodic swarm health monitoring
        this.startSwarmMonitoring();
    }

    /**
     * Initialize the BigDaddyG agent with comprehensive capabilities
     */
    initializeBigDaddyG() {
        const bigDaddyGCapabilities = [
            'Assembly Compiler & IDE',
            'Shellcode Generation',
            'Browser Automation',
            'Code Compilation (36+ languages)',
            'Agent Orchestration',
            'Telemetry & Analytics',
            'GhostShell UI Integration',
            'Copilot Switch Integration',
            'Swarm Introspection',
            'Fallback Triggering',
            'Context Sync'
        ];

        const bigDaddyGLogic = async (taskData) => {
            const { action, input, context } = taskData;

            // Track the incoming request
            this.analytics.track({
                type: 'agent',
                agent: 'BigDaddyG',
                action,
                success: true,
                latency: 0,
                entropy: this.calculateEntropy(input || context)
            });

            switch (action) {
                case 'compile':
                    return await this.handleCompile(input, context);

                case 'generate':
                    return await this.handleGenerate(input, context);

                case 'introspect':
                    return this.handleIntrospection(context);

                case 'fallback':
                    return await this.handleFallback(input, context);

                case 'sync':
                    return await this.handleSync(input, context);

                default:
                    return {
                        success: false,
                        message: `Unknown action: ${action}`,
                        suggestions: ['compile', 'generate', 'introspect', 'fallback', 'sync']
                    };
            }
        };

        const bigDaddyG = new AgentWrapper('BigDaddyG', bigDaddyGCapabilities, bigDaddyGLogic, {
            port: 8082, // Dedicated port for BigDaddyG
            autoRestart: true,
            maxRestarts: 5
        });

        // Set up visual components
        bigDaddyG.setGlyphRenderer(this.glyphRenderer);
        bigDaddyG.setSyncVisualizer(this.syncVisualizer);

        this.agents.set('BigDaddyG', bigDaddyG);
        console.log('🚀 BigDaddyG agent initialized and ready');
    }

    /**
     * Handle compilation requests
     */
    async handleCompile(input, context) {
        // Simulate compilation logic
        const startTime = Date.now();

        try {
            // This would integrate with the existing compiler system
            const result = `Compiled ${context?.language || 'code'} successfully in ${Date.now() - startTime}ms`;

            // Log conversation
            this.analytics.trackConversation('BigDaddyG', input, result, {
                action: 'compile',
                success: true,
                latency: Date.now() - startTime,
                entropy: this.calculateEntropy(result)
            });

            return { success: true, result, compilationTime: Date.now() - startTime };
        } catch (error) {
            this.analytics.trackConversation('BigDaddyG', input, error.message, {
                action: 'compile',
                success: false,
                latency: Date.now() - startTime,
                entropy: 0.9
            });
            throw error;
        }
    }

    /**
     * Handle code generation requests
     */
    async handleGenerate(input, context) {
        const startTime = Date.now();

        try {
            // Generate code based on input
            const generatedCode = `// Generated code for: ${input}\nconsole.log('Hello from BigDaddyG!');`;

            this.analytics.trackConversation('BigDaddyG', input, generatedCode, {
                action: 'generate',
                success: true,
                latency: Date.now() - startTime,
                entropy: this.calculateEntropy(generatedCode)
            });

            return { success: true, code: generatedCode, generationTime: Date.now() - startTime };
        } catch (error) {
            this.analytics.trackConversation('BigDaddyG', input, error.message, {
                action: 'generate',
                success: false,
                latency: Date.now() - startTime,
                entropy: 0.9
            });
            throw error;
        }
    }

    /**
     * Handle introspection requests
     */
    handleIntrospection(context) {
        const introspection = {
            agent: 'BigDaddyG',
            uptime: this.agents.get('BigDaddyG')?.getUptime() || 0,
            capabilities: this.agents.get('BigDaddyG')?.capabilities || [],
            telemetry: this.analytics.analyticsData.agentMetrics['BigDaddyG'] || {},
            swarmStatus: this.getSwarmStatus(),
            context
        };

        this.analytics.track({
            type: 'introspection',
            agent: 'BigDaddyG',
            action: 'introspect',
            success: true,
            latency: 0,
            entropy: 0.3
        });

        return introspection;
    }

    /**
     * Handle fallback triggering
     */
    async handleFallback(input, context) {
        const fallbackResult = {
            triggered: true,
            fallbackAgent: 'SystemFallback',
            action: 'recovery_mode',
            message: `Fallback triggered for: ${input}`
        };

        this.analytics.track({
            type: 'swarm',
            swarmId: 'BigDaddyG-fallback',
            action: 'fallback',
            success: true,
            latency: 0,
            entropy: 0.8
        });

        return fallbackResult;
    }

    /**
     * Handle context synchronization
     */
    async handleSync(input, context) {
        const syncResult = {
            synced: true,
            participants: ['BigDaddyG'],
            context: context,
            timestamp: new Date().toISOString()
        };

        this.analytics.track({
            type: 'swarm',
            swarmId: 'global-sync',
            action: 'twinsie_sync',
            success: true,
            latency: 0,
            entropy: 0.2
        });

        return syncResult;
    }

    /**
     * Get overall swarm status
     */
    getSwarmStatus() {
        const agents = Array.from(this.agents.values()).map(agent => agent.getStatus());
        const stats = this.analytics.getStats();

        return {
            totalAgents: agents.length,
            activeAgents: agents.filter(a => a.healthy).length,
            totalTasks: stats.totalTasks,
            successRate: stats.successRate,
            avgLatency: stats.avgLatency,
            agents
        };
    }

    /**
     * Calculate entropy for visualization
     */
    calculateEntropy(text) {
        if (!text || typeof text !== 'string') return 0.5;

        const chars = text.split('');
        const uniqueChars = new Set(chars);
        return Math.min(uniqueChars.size / chars.length, 1.0);
    }

    /**
     * Set glyph renderer for all agents
     */
    setGlyphRenderer(renderer) {
        this.glyphRenderer = renderer;
        this.agents.forEach(agent => agent.setGlyphRenderer(renderer));
    }

    /**
     * Set sync visualizer for all agents
     */
    setSyncVisualizer(visualizer) {
        this.syncVisualizer = visualizer;
        this.agents.forEach(agent => agent.setSyncVisualizer(visualizer));
    }

    /**
     * Start periodic swarm health monitoring
     */
    startSwarmMonitoring() {
        setInterval(() => {
            this.monitorSwarmHealth();
        }, 5000); // Every 5 seconds
    }

    /**
     * Monitor swarm health and trigger fallbacks if needed
     */
    async monitorSwarmHealth() {
        for (const [name, agent] of this.agents) {
            try {
                // Check if agent is responding
                const health = await agent.makeRequest('GET', '/health');

                if (health.status !== 'healthy') {
                    console.warn(`⚠️ Agent ${name} health check failed`);
                    agent.emitGlyph('health_check', 'failed', 0.7);
                } else {
                    agent.emitGlyph('health_check', 'success', 0.2);
                }
            } catch (error) {
                console.error(`❌ Agent ${name} health check error:`, error);
                agent.emitGlyph('health_check', 'error', 0.9);

                // Trigger fallback if agent is unresponsive
                if (name === 'BigDaddyG') {
                    await this.handleFallback('BigDaddyG unresponsive', { autoRecovery: true });
                }
            }
        }
    }

    /**
     * Get orchestrator status
     */
    getStatus() {
        return {
            orchestrator: 'SwarmOrchestrator',
            agents: Array.from(this.agents.keys()),
            swarmStatus: this.getSwarmStatus(),
            analytics: this.analytics.getStats(),
            timestamp: new Date().toISOString()
        };
    }

    /**
     * Execute a task through the swarm
     */
    async executeTask(task, options = {}) {
        const startTime = Date.now();

        try {
            // Route task to appropriate agent
            const result = await this.routeTask(task, options);

            // Track successful execution
            this.analytics.track({
                type: 'swarm',
                swarmId: 'global-execution',
                action: 'task_routing',
                success: true,
                latency: Date.now() - startTime,
                entropy: this.calculateEntropy(JSON.stringify(result))
            });

            return result;
        } catch (error) {
            // Track failed execution
            this.analytics.track({
                type: 'swarm',
                swarmId: 'global-execution',
                action: 'task_error',
                success: false,
                latency: Date.now() - startTime,
                entropy: 0.9
            });

            throw error;
        }
    }

    /**
     * Route task to appropriate agent
     */
    async routeTask(task, options) {
        // Simple routing - BigDaddyG handles everything for now
        const agent = this.agents.get('BigDaddyG');
        if (!agent) {
            throw new Error('No agents available');
        }

        const taskData = {
            action: task.type || 'generate',
            input: task.input,
            context: options
        };

        return await agent.executeTask(taskData);
    }
}

// Export for use in other modules
module.exports = SwarmOrchestrator;

// Create global instance if running in Node.js
if (typeof global !== 'undefined') {
    global.SwarmOrchestrator = SwarmOrchestrator;
}
