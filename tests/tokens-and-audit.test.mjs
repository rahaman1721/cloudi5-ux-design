import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('Cloudi5 Design Tokens & Accessibility Audit', () => {
  it('validates tokens/design-tokens.json color palette & breakpoints', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf8'));
    assert.equal(tokens.wcagTarget, 'AA');
    for (const [k, hex] of Object.entries(tokens.color)) {
      assert.match(String(hex), /^#[0-9A-Fa-f]{6}$/, `Invalid hex token ${k}`);
    }
    assert.ok(tokens.breakpoints.desktop > tokens.breakpoints.tablet);
  });

  it('verifies accessibility audit & security policy presence', () => {
    assert.ok(fs.existsSync(path.join(root, 'ACCESSIBILITY_AUDIT.md')));
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
  });
});
