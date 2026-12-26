import test from 'node:test';
import assert from 'node:assert/strict';
import { SELECTED_PROJECTS } from '../data/portfolioData';
import {
  clampPageIndex,
  createEmptyCustomization,
  filterProjectsByCategory,
  formatEditorialIndex,
  getAdjacentProjectId,
  getContactHref,
  normalizeExternalUrl,
  parseStoredCustomization,
  resolveAssetUrl,
  resolveContactValue,
} from './portfolioLogic';

test('filterProjectsByCategory returns all projects when category is all', () => {
  const result = filterProjectsByCategory(SELECTED_PROJECTS, 'all');
  assert.equal(result.length, SELECTED_PROJECTS.length);
});

test('filterProjectsByCategory narrows to exact matching category', () => {
  const social = filterProjectsByCategory(SELECTED_PROJECTS, 'social-media');
  assert.equal(social.length, 1);
  assert.equal(social[0].id, 'proj-social-media');

  const photo = filterProjectsByCategory(
    SELECTED_PROJECTS,
    'photography-documentation'
  );
  assert.equal(photo.length, 1);
  assert.equal(photo[0].id, 'proj-photography');
});

test('getAdjacentProjectId wraps cleanly forward and backward', () => {
  const firstId = SELECTED_PROJECTS[0].id;
  const lastId = SELECTED_PROJECTS[SELECTED_PROJECTS.length - 1].id;

  assert.equal(getAdjacentProjectId(SELECTED_PROJECTS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentProjectId(SELECTED_PROJECTS, lastId, 'next'), firstId);
  assert.equal(
    getAdjacentProjectId(SELECTED_PROJECTS, firstId, 'next'),
    SELECTED_PROJECTS[1].id
  );
  assert.equal(getAdjacentProjectId([], firstId, 'next'), null);
});

test('clampPageIndex and formatEditorialIndex handle bounds safely', () => {
  assert.equal(clampPageIndex(-3, 8), 0);
  assert.equal(clampPageIndex(12, 8), 7);
  assert.equal(clampPageIndex(3, 8), 3);
  assert.equal(clampPageIndex(2, 0), 0);

  assert.equal(formatEditorialIndex(1), '01');
  assert.equal(formatEditorialIndex(8), '08');
  assert.equal(formatEditorialIndex(12), '12');
  assert.equal(formatEditorialIndex(-4), '00');
});

test('resolveContactValue never fabricates missing details', () => {
  const empty = resolveContactValue('   ', '[Add professional email]');
  assert.equal(empty.isPlaceholder, true);
  assert.equal(empty.value, '[Add professional email]');

  const filled = resolveContactValue('futra@example.com', '[Add professional email]');
  assert.equal(filled.isPlaceholder, false);
  assert.equal(filled.value, 'futra@example.com');
});

test('getContactHref builds safe links only for valid formats', () => {
  assert.equal(getContactHref('email', ''), null);
  assert.equal(getContactHref('email', 'hello@example.com'), 'mailto:hello@example.com');
  assert.equal(getContactHref('linkedin', 'linkedin.com/in/futra'), 'https://linkedin.com/in/futra');
  assert.equal(getContactHref('linkedin', 'not a url'), null);
  assert.equal(getContactHref('instagram', '@futra.design'), 'https://instagram.com/futra.design');
  assert.equal(getContactHref('portfolioInfo', 'Aceh, Indonesia'), null);
});

test('normalizeExternalUrl validates safe http(s) URLs and bare domains', () => {
  assert.equal(
    normalizeExternalUrl('https://drive.google.com/drive/folders/abc123'),
    'https://drive.google.com/drive/folders/abc123'
  );
  assert.equal(
    normalizeExternalUrl('drive.google.com/drive/folders/abc123'),
    'https://drive.google.com/drive/folders/abc123'
  );
  assert.equal(
    normalizeExternalUrl('behance.net/gallery/12345/poster'),
    'https://behance.net/gallery/12345/poster'
  );
  assert.equal(normalizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(normalizeExternalUrl('not a link'), null);
  assert.equal(normalizeExternalUrl('   '), null);
});

test('resolveAssetUrl prefers custom upload and falls back to default plate', () => {
  const def = resolveAssetUrl('portrait', '/default.jpg', {});
  assert.deepEqual(def, { src: '/default.jpg', isCustom: false });

  const custom = resolveAssetUrl('portrait', '/default.jpg', {
    portrait: 'data:image/jpeg;base64,abc',
  });
  assert.deepEqual(custom, {
    src: 'data:image/jpeg;base64,abc',
    isCustom: true,
  });
});

test('parseStoredCustomization gracefully recovers from malformed JSON', () => {
  assert.deepEqual(parseStoredCustomization(null), createEmptyCustomization());
  assert.deepEqual(parseStoredCustomization('{broken'), createEmptyCustomization());

  const parsed = parseStoredCustomization(
    JSON.stringify({
      contact: { email: 'test@example.com', linkedin: 123 },
      customAssets: { portrait: 'data:image/png;base64,xyz', 'project-01': '' },
      projectLinks: {
        'project-01': 'https://drive.google.com/drive/folders/abc',
        'project-02': '   ',
      },
      experienceDesigns: {
        'exp-baizan-koffie-01': {
          image: 'data:image/jpeg;base64,design1',
          link: ' https://instagram.com/p/abc ',
        },
        'exp-kejaksaan-01': { image: '', link: '   ' },
        badEntry: 'not-an-object',
      },
    })
  );
  assert.equal(parsed.contact.email, 'test@example.com');
  assert.equal(parsed.contact.linkedin, 'https://www.linkedin.com/in/futra/');
  assert.equal(parsed.customAssets.portrait, 'data:image/png;base64,xyz');
  assert.equal(parsed.customAssets['project-01'], undefined);
  assert.equal(
    parsed.projectLinks['project-01'],
    'https://drive.google.com/drive/folders/abc'
  );
  assert.equal(parsed.projectLinks['project-02'], undefined);
  assert.deepEqual(parsed.experienceDesigns['exp-baizan-koffie-01'], {
    image: 'data:image/jpeg;base64,design1',
    link: 'https://instagram.com/p/abc',
  });
  assert.equal(parsed.experienceDesigns['exp-kejaksaan-01'], undefined);
  assert.equal(parsed.experienceDesigns.badEntry, undefined);
});
