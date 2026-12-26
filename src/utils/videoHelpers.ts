export type VideoSourceKind =
  | 'youtube'
  | 'vimeo'
  | 'direct'
  | 'external'
  | 'invalid';

export interface ParsedVideoInfo {
  kind: VideoSourceKind;
  url: string;
  embedUrl?: string;
  autoThumbnailUrl?: string;
  platformLabel: string;
}

const DIRECT_VIDEO_EXT = /\.(mp4|webm|ogg|mov)(\?.*|#.*)?$/i;

export function parseVideoUrl(rawInput: string): ParsedVideoInfo {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { kind: 'invalid', url: '', platformLabel: 'Invalid Link' };
  }

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    if (/^(www\.)?(youtube\.com|youtu\.be|vimeo\.com|instagram\.com|tiktok\.com|drive\.google\.com)/i.test(normalized)) {
      normalized = `https://${normalized}`;
    } else {
      return { kind: 'invalid', url: trimmed, platformLabel: 'Invalid Link' };
    }
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return { kind: 'invalid', url: trimmed, platformLabel: 'Invalid Link' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { kind: 'invalid', url: trimmed, platformLabel: 'Invalid Link' };
  }

  const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
  const path = parsed.pathname;

  // YouTube (watch, youtu.be, shorts, embed)
  if (host === 'youtu.be') {
    const id = path.replace(/^\//, '').split('/')[0];
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'youtube',
        url: normalized,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        autoThumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        platformLabel: 'YouTube',
      };
    }
  }

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const watchId = parsed.searchParams.get('v');
    const shortMatch = path.match(/^\/(shorts|embed)\/([a-zA-Z0-9_-]{6,20})/);
    const id = watchId ?? shortMatch?.[2] ?? null;
    if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        kind: 'youtube',
        url: normalized,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        autoThumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        platformLabel: path.startsWith('/shorts/') ? 'YouTube Shorts' : 'YouTube',
      };
    }
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = path.match(/(?:\/video)?\/(\d{5,15})/);
    if (match?.[1]) {
      return {
        kind: 'vimeo',
        url: normalized,
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
        platformLabel: 'Vimeo',
      };
    }
  }

  // Direct HTML5 video file URL
  if (DIRECT_VIDEO_EXT.test(path)) {
    return {
      kind: 'direct',
      url: normalized,
      platformLabel: 'Direct Video',
    };
  }

  // Known external video hosts (opened cleanly via thumbnail + Play link)
  if (host === 'instagram.com') {
    return {
      kind: 'external',
      url: normalized,
      platformLabel: 'Instagram Reel',
    };
  }
  if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
    return {
      kind: 'external',
      url: normalized,
      platformLabel: 'TikTok Video',
    };
  }
  if (host === 'drive.google.com') {
    return {
      kind: 'external',
      url: normalized,
      platformLabel: 'Google Drive Video',
    };
  }

  return {
    kind: 'external',
    url: normalized,
    platformLabel: 'External Video Link',
  };
}
