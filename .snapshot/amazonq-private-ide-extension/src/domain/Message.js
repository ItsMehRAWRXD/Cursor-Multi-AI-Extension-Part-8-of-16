class Message {
    constructor(role, content, metadata = {}) {
        this.id = Date.now() + Math.random();
        this.role = role;
        this.content = content;
        this.timestamp = new Date();
        this.metadata = metadata;
    }

    toJSON() {
        return {
            id: this.id,
            role: this.role,
            content: this.content,
            timestamp: this.timestamp,
            metadata: this.metadata
        };
    }

    static fromJSON(json) {
        const msg = new Message(json.role, json.content, json.metadata);
        msg.id = json.id;
        msg.timestamp = new Date(json.timestamp);
        return msg;
    }
}

module.exports = Message;
