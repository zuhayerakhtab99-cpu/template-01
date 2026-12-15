import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  hash: '',
  navigate: () => {},
});

function normalizePath(path: string): string {
  if (!path) return '/';
  const [clean] = path.split('#');
  const [withoutQuery] = clean.split('?');
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.endsWith('/') ? withoutQuery.slice(0, -1) : withoutQuery;
}

function splitTarget(to: string): { pathname: string; hash: string } {
  const hashIndex = to.indexOf('#');
  if (hashIndex === -1) {
    return { pathname: normalizePath(to), hash: '' };
  }
  const rawPath = to.slice(0, hashIndex);
  const hash = to.slice(hashIndex + 1);
  return {
    pathname: rawPath ? normalizePath(rawPath) : normalizePath(window.location.pathname),
    hash,
  };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [hash, setHash] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : ''
  );

  const scrollToTarget = useCallback((targetHash: string) => {
    if (!targetHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.requestAnimationFrame(() => {
      const el = document.getElementById(targetHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (targetHash === 'enquiry-form' || targetHash === 'quote') {
          const input = el.querySelector<HTMLInputElement>('input');
          window.setTimeout(() => input?.focus({ preventScroll: true }), 260);
        }
      }
    });
  }, []);

  const navigate = useCallback(
    (to: string) => {
      if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:') || to.startsWith('tel:')) {
        window.location.href = to;
        return;
      }

      const next = splitTarget(to);
      const nextUrl = next.hash ? `${next.pathname}#${next.hash}` : next.pathname;

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      setPathname(next.pathname);
      setHash(next.hash);
      scrollToTarget(next.hash);
    },
    [scrollToTarget]
  );

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      const nextHash = window.location.hash.replace(/^#/, '');
      setPathname(nextPath);
      setHash(nextHash);
      scrollToTarget(nextHash);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToTarget]);

  return (
    <RouterContext.Provider value={{ pathname, hash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  return useContext(RouterContext);
}

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export function AppLink({ to, onClick, children, ...props }: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export function usePageSeo(options: {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
}) {
  useEffect(() => {
    document.title = options.title;

    const updateMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    updateMeta('meta[name="description"]', 'name', 'description', options.description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', options.title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', options.description);
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', options.title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', options.description);

    const canonicalUrl = `${window.location.origin}${options.path}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const existingBreadcrumb = document.getElementById('dynamic-breadcrumb-ld');
    if (existingBreadcrumb) {
      existingBreadcrumb.remove();
    }

    if (options.breadcrumbs && options.breadcrumbs.length > 0) {
      const script = document.createElement('script');
      script.id = 'dynamic-breadcrumb-ld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: options.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${window.location.origin}${b.path}`,
        })),
      });
      document.head.appendChild(script);
    }
  }, [options.title, options.description, options.path, options.breadcrumbs]);
}
