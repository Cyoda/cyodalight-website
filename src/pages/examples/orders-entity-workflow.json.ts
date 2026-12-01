import type { APIRoute } from 'astro';
import workflow from '../../data/orders-entity-workflow.json';

// Serves the homepage quickstart's workflow so the curl commands run as copied.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(workflow, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json' },
  });
