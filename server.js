import Fastify from 'fastify';
import fastifyView from '@fastify/view';
import fastifyStatic from '@fastify/static';
import pug from 'pug';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fastify = Fastify({ logger: true });

fastify.register(fastifyView, {
  engine: { pug },
  root: path.join(__dirname, 'views'),
  viewExt: 'pug',
});

fastify.register(fastifyStatic, {
  root: path.join(__dirname, 'views'),
  prefix: '/',
});

let tasks = [
  { id: uuidv4(), name: 'Доделать complete' },
  { id: uuidv4(), name: 'Разобраться с Fastify' }
];

fastify.get('/', async (request, reply) => {
  return reply.view('index.pug', { tasks });
});

fastify.post('/items', async (request, reply) => {
  const { name } = request.body;
  if (!name) return reply.code(400).send({ error: 'Имя задачи обязательно' });
  
  const newTask = { id: uuidv4(), name };
  tasks.push(newTask);
  return reply.code(201).send(newTask);
});

fastify.delete('/items/:id', async (request, reply) => {
  const { id } = request.params;
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return reply.code(404).send({ message: 'Задача не найдена' });
  
  tasks.splice(index, 1);
  return reply.code(204).send();
});

fastify.put('/items/:id', async (request, reply) => {
  const { id } = request.params;
  const { name } = request.body;
  const task = tasks.find(t => t.id === id);
  
  if (!task) return reply.code(404).send({ message: 'Задача не найдена' });
  
  task.name = name;
  return reply.code(200).send({ message: 'OK', task });
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    process.exit(1);
  }
};

start();