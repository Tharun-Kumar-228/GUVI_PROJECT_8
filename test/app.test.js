const request = require('supertest');
const mongoose = require('mongoose');
const { app, Task } = require('../app');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Task.deleteMany({});
});

describe('Task API endpoints', () => {
  it('should create a new task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test task' });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('title', 'Test task');
    expect(res.body).toHaveProperty('completed', false);
  });

  it('should get all tasks', async () => {
    await Task.create({ title: 'Task 1' });
    await Task.create({ title: 'Task 2' });

    const res = await request(app).get('/api/tasks');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.length).toEqual(2);
  });

  it('should update a task', async () => {
    const task = await Task.create({ title: 'Task to update' });

    const res = await request(app)
      .patch(`/api/tasks/${task._id}`)
      .send({ completed: true });

    expect(res.statusCode).toEqual(200);
    expect(res.body.completed).toEqual(true);
  });

  it('should delete a task', async () => {
    const task = await Task.create({ title: 'Task to delete' });

    const res = await request(app).delete(`/api/tasks/${task._id}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual('Task deleted');
    
    const checkTask = await Task.findById(task._id);
    expect(checkTask).toBeNull();
  });
});
