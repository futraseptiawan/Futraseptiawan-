import test from 'node:test';
import assert from 'node:assert/strict';
import { parseVideoUrl } from './videoHelpers';

test('parseVideoUrl parses YouTube watch, short, and shorts links', () => {
  const watch = parseVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(watch.kind, 'youtube');
  assert.equal(
    watch.embedUrl,
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
  );
  assert.equal(
    watch.autoThumbnailUrl,
    'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg'
  );

  const shortUrl = parseVideoUrl('https://youtu.be/dQw4w9WgXcQ');
  assert.equal(shortUrl.kind, 'youtube');

  const shorts = parseVideoUrl('https://youtube.com/shorts/abc123XYZ00');
  assert.equal(shorts.kind, 'youtube');
  assert.equal(shorts.platformLabel, 'YouTube Shorts');
});

test('parseVideoUrl parses Vimeo links cleanly', () => {
  const vimeo = parseVideoUrl('https://vimeo.com/123456789');
  assert.equal(vimeo.kind, 'vimeo');
  assert.equal(vimeo.embedUrl, 'https://player.vimeo.com/video/123456789');
});

test('parseVideoUrl detects direct video files and external social platforms', () => {
  const mp4 = parseVideoUrl('https://example.com/reel.mp4?download=1');
  assert.equal(mp4.kind, 'direct');

  const ig = parseVideoUrl('instagram.com/reel/CxExample123/');
  assert.equal(ig.kind, 'external');
  assert.equal(ig.url, 'https://instagram.com/reel/CxExample123/');
  assert.equal(ig.platformLabel, 'Instagram Reel');

  const tiktok = parseVideoUrl('https://www.tiktok.com/@futra/video/987654321');
  assert.equal(tiktok.kind, 'external');
  assert.equal(tiktok.platformLabel, 'TikTok Video');
});

test('parseVideoUrl rejects unsafe or invalid inputs', () => {
  assert.equal(parseVideoUrl('').kind, 'invalid');
  assert.equal(parseVideoUrl('javascript:alert(1)').kind, 'invalid');
  assert.equal(parseVideoUrl('not a video link').kind, 'invalid');
});
