const AWS = require('aws-sdk');

class CloudFormationManager {
    constructor() {
        this.cfn = new AWS.CloudFormation({ region: process.env.AWS_REGION || 'us-east-1' });
    }

    async listStacks(status = ['CREATE_COMPLETE', 'UPDATE_COMPLETE']) {
        try {
            const result = await this.cfn.listStacks({ StackStatusFilter: status }).promise();
            return { success: true, stacks: result.StackSummaries.map(s => ({ name: s.StackName, status: s.StackStatus, created: s.CreationTime })) };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async describeStack(stackName) {
        try {
            const result = await this.cfn.describeStacks({ StackName: stackName }).promise();
            return { success: true, stack: result.Stacks[0] };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async createStack(stackName, templateBody, parameters = []) {
        const params = {
            StackName: stackName,
            TemplateBody: templateBody,
            Parameters: parameters,
            Capabilities: ['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM']
        };

        try {
            const result = await this.cfn.createStack(params).promise();
            return { success: true, stackId: result.StackId };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async updateStack(stackName, templateBody, parameters = []) {
        const params = {
            StackName: stackName,
            TemplateBody: templateBody,
            Parameters: parameters,
            Capabilities: ['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM']
        };

        try {
            const result = await this.cfn.updateStack(params).promise();
            return { success: true, stackId: result.StackId };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async deleteStack(stackName) {
        try {
            await this.cfn.deleteStack({ StackName: stackName }).promise();
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getTemplate(stackName) {
        try {
            const result = await this.cfn.getTemplate({ StackName: stackName }).promise();
            return { success: true, template: result.TemplateBody };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

module.exports = CloudFormationManager;
