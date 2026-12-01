// frontend/src/utils/imageUrl.js

const API_HOST = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/api\/?$/, '');

const extractDeptCode = (dept) => {
  if (!dept) return '';
  return String(dept.code || dept.id || '')
    .trim()
    .toLowerCase();
};

export const getDepartmentFallbackImage = (dept) => {
  const code = extractDeptCode(dept);
  if (dept?.fallback_image && String(dept.fallback_image).startsWith('/assets/')) {
    return dept.fallback_image;
  }
  if (dept?.image && String(dept.image).startsWith('/assets/')) {
    return dept.image;
  }
  return code ? `/assets/images/departments/${code}.jpg` : '/assets/images/promo-banner.jpg';
};

export const resolveDepartmentImage = (dept) => {
  if (!dept) return '/assets/images/promo-banner.jpg';

  const raw = String(dept.image_url || dept.image || '').trim();
  if (!raw) {
    return getDepartmentFallbackImage(dept);
  }

  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:')) {
    return raw;
  }

  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  if (normalized.startsWith('/uploads/') && API_HOST) {
    return `${API_HOST}${normalized}`;
  }

  return normalized;
};

export const handleDepartmentImageError = (event, dept) => {
  const img = event.currentTarget;
  const step = Number(img.dataset.fallbackStep || '0');
  const assetFallback = getDepartmentFallbackImage(dept);

  if (step === 0 && assetFallback && !img.src.endsWith(assetFallback)) {
    img.dataset.fallbackStep = '1';
    img.src = assetFallback;
    return;
  }

  if (step < 2) {
    img.dataset.fallbackStep = '2';
    img.onerror = null;
    img.src = '/assets/images/promo-banner.jpg';
  }
};
