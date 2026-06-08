import { type FastifyInstance, RouteShorthandOptions } from 'fastify';

const APP_TITLE = 'PolyShopping';

export async function appConfigRoutes(fastify: FastifyInstance) {
  const getConfigOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            title: { type: 'string' },
          },
          required: ['title'],
        },
      },
    },
  };

  fastify.get('/api/config', getConfigOpts, async () => {
    return { title: APP_TITLE };
  });
}
