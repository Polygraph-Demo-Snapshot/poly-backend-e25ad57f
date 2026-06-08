import { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import { productsRoutes } from '../products/routes.js';
import { appConfigRoutes } from '../app-config/routes.js';

export async function app(fastify: FastifyInstance) {
  await fastify.register(cors, { origin: true });
  await fastify.register(productsRoutes);
  await fastify.register(appConfigRoutes);
}
