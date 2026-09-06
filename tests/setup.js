// ITCS333 A7 — test setup. DO NOT MODIFY.
import '@testing-library/jest-dom/vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

// Default mock API: two items. Individual tests may override with server.use().
export const ITEMS = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 }
];

export const server = setupServer(
  http.get('/api/items', () => HttpResponse.json(ITEMS)),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({ id: 3, ...body }, { status: 201 });
  })
);

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
