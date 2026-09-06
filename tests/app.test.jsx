// ITCS333 A7 autograder — Vitest + Testing Library + MSW. DO NOT MODIFY.
import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server, ITEMS } from './setup.js';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import App from '../src/App.jsx';

describe('A7 — React SPA', () => {

  test('1. renders list from mocked API data (20)', async () => {
    render(<App />);
    expect(await screen.findByText('Notebook')).toBeInTheDocument();
    expect(await screen.findByText('Pen')).toBeInTheDocument();
  });

  test('2. loading indicator shown before resolve (10)', async () => {
    server.use(
      http.get('/api/items', async () => {
        await new Promise((r) => setTimeout(r, 100));
        return HttpResponse.json(ITEMS);
      })
    );
    render(<App />);
    // some loading indicator must be present immediately
    const loading = screen.queryByText(/loading/i) || screen.queryByRole('status') || screen.queryByTestId('loading');
    expect(loading).toBeTruthy();
    expect(await screen.findByText('Notebook')).toBeInTheDocument();
  });

  test('3. error state rendered on API failure (15)', async () => {
    server.use(http.get('/api/items', () => new HttpResponse(null, { status: 500 })));
    render(<App />);
    const err = await screen.findByText(/error|failed|something went wrong/i);
    expect(err).toBeInTheDocument();
  });

  test('4. detail navigation renders item details (15)', async () => {
    const user = userEvent.setup();
    render(<App />);
    const item = await screen.findByText('Notebook');
    await user.click(item);
    // detail view should show more info (price) for the selected item
    expect(await screen.findByText(/3\.5|\$3|price/i)).toBeInTheDocument();
  });

  test('5. form validation blocks empty; valid submit POSTs and updates list (25)', async () => {
    const user = userEvent.setup();
    let posted = null;
    server.use(
      http.get('/api/items', () => HttpResponse.json(ITEMS)),
      http.post('/api/items', async ({ request }) => {
        posted = await request.json();
        return HttpResponse.json({ id: 3, ...posted }, { status: 201 });
      })
    );
    render(<App />);
    await screen.findByText('Notebook');

    const nameInput = screen.getByLabelText(/name/i) || screen.getByPlaceholderText(/name/i);
    const submit = screen.getByRole('button', { name: /add|create|save|submit/i });

    // empty submit blocked
    await user.click(submit);
    expect(posted).toBeNull();

    // valid submit
    await user.type(nameInput, 'Eraser');
    await user.click(submit);
    await waitFor(() => expect(posted).not.toBeNull());
    expect(posted.name).toBe('Eraser');
    expect(await screen.findByText('Eraser')).toBeInTheDocument();
  });

  test('6. component decomposition >= 3 components (15)', () => {
    const dir = join(__dirname, '..', 'src', 'components');
    let count = 0;
    try {
      count = readdirSync(dir).filter((f) => /\.(jsx?|tsx?)$/.test(f)).length;
    } catch { /* dir may not exist */ }
    const appSrc = readFileSync(join(__dirname, '..', 'src', 'App.jsx'), 'utf8');
    const inlineComponents = (appSrc.match(/function\s+[A-Z][A-Za-z0-9]*\s*\(|const\s+[A-Z][A-Za-z0-9]*\s*=\s*\(/g) || []).length;
    expect(count + inlineComponents).toBeGreaterThanOrEqual(3);
  });
});
