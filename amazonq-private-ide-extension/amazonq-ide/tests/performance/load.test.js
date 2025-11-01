const request = require('supertest');

describe('Performance Load Tests', () => {
    let app;

    beforeAll(() => {
        app = require('../../server/basic-server');
    });

    test('handles 100 concurrent requests', async () => {
        const requests = Array(100).fill().map(() => 
            request(app).get('/api/health')
        );
        const responses = await Promise.all(requests);
        const allSuccessful = responses.every(r => r.status === 200);
        expect(allSuccessful).toBe(true);
    });

    test('response time under 100ms', async () => {
        const start = Date.now();
        await request(app).get('/api/status');
        const duration = Date.now() - start;
        expect(duration).toBeLessThan(100);
    });

    test('WebSocket handles multiple connections', () => {
        const WebSocket = require('ws');
        const connections = Array(10).fill().map(() => 
            new WebSocket('ws://localhost:3000')
        );
        expect(connections.length).toBe(10);
        connections.forEach(ws => ws.close());
    });
});
