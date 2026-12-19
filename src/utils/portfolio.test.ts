import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterTechnologies,
  generateCvPlainText,
  getActiveSectionId,
  resolveExternalLink,
  validateInquiryForm,
} from './portfolio';
import { TECHNOLOGIES } from '../data/technologies';
import { PROJECTS } from '../data/projects';

test('projects dataset contains exactly four editable placeholder projects', () => {
  assert.equal(PROJECTS.length, 4);
  assert.deepEqual(
    PROJECTS.map((p) => p.title),
    ['Project One', 'Project Two', 'Project Three', 'Project Four'],
  );
  assert.deepEqual(
    PROJECTS.map((p) => p.category),
    [
      'SaaS / AI Platform',
      'FinTech / Trading',
      'Productivity / Management',
      'Networking / Technology',
    ],
  );
});

test('filterTechnologies filters by category and distinguishes Firebase as actively learning', () => {
  const all = filterTechnologies(TECHNOLOGIES, 'all');
  assert.equal(all.length, TECHNOLOGIES.length);

  const backend = filterTechnologies(TECHNOLOGIES, 'backend-cloud');
  assert.equal(backend.length, 1);
  assert.equal(backend[0].name, 'Firebase');
  assert.equal(backend[0].readiness, 'actively-learning');

  const frontend = filterTechnologies(TECHNOLOGIES, 'frontend');
  assert.equal(frontend.length, 5);
  assert.ok(frontend.every((item) => item.readiness === 'delivery-ready'));
});

test('resolveExternalLink treats null or invalid URLs as placeholders', () => {
  assert.deepEqual(resolveExternalLink(null, 'Live Demo'), {
    isPlaceholder: true,
    href: null,
    displayLabel: 'Live Demo',
  });
  assert.deepEqual(resolveExternalLink('not-a-url', 'Source Code'), {
    isPlaceholder: true,
    href: null,
    displayLabel: 'Source Code',
  });
  assert.deepEqual(resolveExternalLink('https://example.com/demo', 'Live Demo'), {
    isPlaceholder: false,
    href: 'https://example.com/demo',
    displayLabel: 'Live Demo',
  });
});

test('validateInquiryForm rejects empty/invalid inputs and accepts complete briefs', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    email: 'invalid-email',
    scope: '',
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.scope);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    name: 'Elena Vance',
    email: 'elena@studio.example',
    scope: 'SaaS Interface Development',
    message: 'Looking for a clean frontend architecture for our upcoming analytics web app.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref produces properly URI-encoded mailto link', () => {
  const href = buildMailtoHref('haile.mariam@example.com', {
    name: 'Alex Rivera',
    email: 'alex@company.com',
    scope: 'Landing Page Development',
    message: 'We need a fast conversion-focused landing page for our Q2 launch.',
  });
  assert.ok(href.startsWith('mailto:haile.mariam%40example.com?subject='));
  assert.ok(href.includes('Landing%20Page%20Development'));
  assert.ok(href.includes('Alex%20Rivera'));
});

test('getActiveSectionId resolves the active section based on scroll position', () => {
  const sections = [
    { id: 'home', top: 0, height: 800 },
    { id: 'about', top: 800, height: 600 },
    { id: 'projects', top: 1400, height: 900 },
    { id: 'contact', top: 2300, height: 600 },
  ];

  assert.equal(getActiveSectionId(sections, 0, 180), 'home');
  assert.equal(getActiveSectionId(sections, 700, 180), 'about');
  assert.equal(getActiveSectionId(sections, 1500, 180), 'projects');
  assert.equal(getActiveSectionId(sections, 2400, 180), 'contact');
});

test('generateCvPlainText includes core capabilities and learning skills cleanly', () => {
  const text = generateCvPlainText({
    name: 'Haile Mariam',
    roleLine: 'Software Developer',
    positioning: 'Building web apps.',
    email: 'haile@example.com',
    coreSkills: ['React', 'JavaScript'],
    learningSkills: ['Firebase'],
    services: ['Frontend Web Development'],
  });
  assert.ok(text.includes('HAILE MARIAM'));
  assert.ok(text.includes('React · JavaScript'));
  assert.ok(text.includes('Firebase'));
});
