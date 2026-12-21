import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  getPageMeta,
} from './pageMeta';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageMeta(pathname);
    const url = absoluteUrl(page.path);
    const image = DEFAULT_OG_IMAGE;

    document.title = page.title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: page.description,
    });
    upsertLink('canonical', url);

    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: page.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: page.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: url,
    });
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website',
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: SITE_NAME,
    });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: image,
    });
    upsertMeta('meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: 'Meme Generator by Sceiiya Studio',
    });
    upsertMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: 'en_US',
    });

    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: page.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: page.description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: image,
    });
    upsertMeta('meta[name="twitter:image:alt"]', {
      name: 'twitter:image:alt',
      content: 'Meme Generator by Sceiiya Studio',
    });
  }, [pathname]);

  return null;
};

export default Seo;
