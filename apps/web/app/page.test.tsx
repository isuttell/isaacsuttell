import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Home from './page';

describe('Home page', () => {
  test('renders the hero, selected work, side projects, and primary links', () => {
    const html = renderToStaticMarkup(createElement(Home));

    assert.match(html, /ISAAC/);
    assert.match(html, /SUTTELL/);
    assert.match(html, /I build tools people depend on\./);
    assert.match(html, /Rosette Nebula/);
    assert.match(html, /SHIPwatch/);
    assert.match(html, /Building with agents/);
    assert.match(html, /Side projects/);
    assert.match(html, /href="\/about"/);
    assert.match(html, /href="\/photography\/astro"/);
  });
});
