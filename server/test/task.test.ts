import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

import app from '../src/app.js';
import { TaskModel } from '../src/modules/task/task.model.js';

let mongoServer: MongoMemoryServer;

describe('api: tasks', () => {
    beforeAll(async () => {
        mongoServer = await MongoMemoryServer.create();
        await mongoose.connect(mongoServer.getUri(), { dbName: 'tasks-test' });
    });

    afterAll(async () => {
        await mongoose.disconnect();
        await mongoServer.stop();
    });

    beforeEach(async () => {
        await TaskModel.deleteMany({});
    });

    it('creates a task and returns it in the task list', async () => {
        const createResponse = await request(app)
            .post('/tasks')
            .send({ title: '  Buy groceries  ', description: 'Milk and bread' });

        expect(createResponse.status).toBe(201);
        expect(createResponse.body).toMatchObject({
            id: expect.any(String),
            title: 'Buy groceries',
            description: 'Milk and bread',
            completed: false,
            isDeleted: false,
        });

        const listResponse = await request(app).get('/tasks');

        expect(listResponse.status).toBe(200);
        expect(listResponse.body).toContainEqual(createResponse.body);
    });

    it('updates an incomplete task and rejects updates after completion', async () => {
        const createResponse = await request(app).post('/tasks').send({ title: 'Draft report' });
        const taskId = createResponse.body.id;

        const updateResponse = await request(app).put(`/tasks/${taskId}`).send({ title: 'Finish report' });

        expect(updateResponse.status).toBe(200);
        expect(updateResponse.body.title).toBe('Finish report');

        const completeResponse = await request(app).put(`/tasks/${taskId}`).send({ completed: true });

        expect(completeResponse.status).toBe(200);
        expect(completeResponse.body.completed).toBe(true);

        const rejectedUpdateResponse = await request(app)
            .put(`/tasks/${taskId}`)
            .send({ title: 'Change completed report' });

        expect(rejectedUpdateResponse.status).toBe(400);
        expect(rejectedUpdateResponse.body.error.message).toBe('Cannot update a completed task');
    });

    it('soft-deletes a task and prevents further updates', async () => {
        const createResponse = await request(app).post('/tasks').send({ title: 'Archive notes' });
        const taskId = createResponse.body.id;

        const deleteResponse = await request(app).delete(`/tasks/${taskId}`);

        expect(deleteResponse.status).toBe(200);
        expect(deleteResponse.body.isDeleted).toBe(true);
        expect(deleteResponse.body.deletedAt).toEqual(expect.any(String));

        const updateResponse = await request(app).put(`/tasks/${taskId}`).send({ title: 'Update archived notes' });

        expect(updateResponse.status).toBe(404);
        expect(updateResponse.body.error.code).toBe('NOT_FOUND');
    });

    it('rejects invalid task input and unknown task IDs', async () => {
        const invalidCreateResponse = await request(app).post('/tasks').send({ title: '   ' });

        expect(invalidCreateResponse.status).toBe(400);
        expect(invalidCreateResponse.body.error.code).toBe('VALIDATION_ERROR');

        const missingtaskResponse = await request(app).put('/tasks/missing-id').send({ title: 'Update' });

        expect(missingtaskResponse.status).toBe(404);
        expect(missingtaskResponse.body.error.code).toBe('NOT_FOUND');
    });
});
