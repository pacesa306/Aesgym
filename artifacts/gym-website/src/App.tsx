import { lazy, Suspense, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

import IntroAnimation from '@/components/IntroAnimation';
import AudioPlayer from '@/components/AudioPlayer';

// These shell pieces are not needed while the intro is covering the screen.
// Keeping them in deferred chunks makes the intro's first render compete with
// fewer modules without changing the shell once it becomes visible.
const MarqueeBanner = lazy(() => import('@/components/MarqueeBanner'));
const Navbar = lazy(() => import('@/components/layout/Navbar'));
const Footer = lazy(() => import('@/components/layout/Footer'));
const MobileBottomBar = lazy(() => import('@/components/MobileBottomBar'));

// ── Lazy-loaded pages (code-split per route) ──────────────────────────────
// Each page is loaded only when the user navigates to it, shrinking the
// initial JS bundle from ~all pages to just the home page + shell.
const HomePage           = lazy(() => import('@/pages/HomePage'));
const SucursalesPage     = lazy(() => import('@/pages/SucursalesPage'));
const SucursalDetailPage = lazy(() => import('@/pages/SucursalDetailPage'));
const BuzonPage          = lazy(() => import('@/pages/BuzonPage'));
const RedesPage          = lazy(() => import('@/pages/RedesPage'));
const ZonaFitnessPage    = lazy(() => import('@/pages/ZonaFitnessPage'));
const RegalosPage        = lazy(() => import('@/pages/RegalosPage'));
const InscripcionPage    = lazy(() => import('@/pages/InscripcionPage'));
const NotFound           = lazy(() => import('@/pages/not-found'));

// Canonical origin — update to your production domain when deploying
const CANONICAL_ORIGIN = 'https://boliviafitness.com';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

// ── Per-page SEO metadata ─────────────────────────────────────────────────
const pageMeta: Record<string, { title: string; description: string; keywords?: string }> = {
  '/': {
    title: 'Bolivia Fitness | Suplementos Americanos en Bolivia',
    description: 'Bolivia Fitness — suplementos y productos deportivos americanos importados directamente de EE.UU. Las mejores marcas al mejor precio en Bolivia.',
    keywords: 'suplementos Bolivia, proteína Santa Cruz, creatina Bolivia, suplementos americanos, Bolivia Fitness',
  },
  '/sucursales': {
    title: 'Tiendas Bolivia Fitness | Puntos de venta en Santa Cruz',
    description: 'Encuentra tu punto de venta Bolivia Fitness en Santa Cruz. Suplementos americanos disponibles en múltiples ubicaciones. Horarios y contacto.',
    keywords: 'tiendas Bolivia Fitness, suplementos Santa Cruz, dónde comprar suplementos Bolivia',
  },
  '/precios': {
    title: 'Precios Bolivia Fitness — Suplementos Americanos',
    description: 'Precios de suplementos y productos deportivos americanos en Bolivia Fitness. Proteínas, creatinas, aminoácidos y más. Compara y elige el mejor.',
    keywords: 'precios gym Bolivia, membresía gimnasio Santa Cruz, planes gym Bolivia',
  },
  '/inscripcion': {
    title: 'Contacto Bolivia Fitness — Pide tus Suplementos',
    description: 'Contáctanos por WhatsApp y pide tus suplementos americanos. Entrega rápida en Santa Cruz de la Sierra, Bolivia.',
    keywords: 'pedir suplementos Bolivia, comprar proteína Santa Cruz, Bolivia Fitness contacto',
  },
  '/suplementos': {
    title: 'Suplementos Deportivos Americanos | Bolivia Fitness',
    description: 'Proteínas, creatina, aminoácidos y suplementos deportivos americanos importados. Las mejores marcas de EE.UU. disponibles en Bolivia.',
    keywords: 'suplementos deportivos Bolivia, proteína Santa Cruz, creatina Bolivia, suplementos americanos',
  },
  '/regalos': {
    title: 'Regalos Gratis | Bolivia Fitness',
    description: 'Con cada compra en Bolivia Fitness llevás un regalo gratis. Poleras, shakers, gorras y más. ¡Aprovecha nuestras promociones!',
    keywords: 'regalo gratis suplementos Bolivia, promo Bolivia Fitness, shaker gratis Santa Cruz',
  },
  '/redes': {
    title: 'Redes Sociales Bolivia Fitness | Instagram y TikTok',
    description: 'Sigue a Bolivia Fitness en Instagram, TikTok y Facebook. Nuevos productos, promociones y novedades de suplementos americanos.',
    keywords: 'Bolivia Fitness instagram, Bolivia Fitness tiktok, redes sociales suplementos Bolivia',
  },
  '/buzon': {
    title: 'Buzón de Sugerencias | Bolivia Fitness',
    description: 'Comparte tu opinión y ayúdanos a mejorar tu experiencia en Bolivia Fitness. Tu feedback es importante para nosotros.',
  },
};

// ── SEO Manager: updates <head> on every route change ────────────────────
function SeoManager() {
  const [location] = useLocation();

  useEffect(() => {
    const meta = pageMeta[location] ?? {
      title: 'Bolivia Fitness | Suplementos Americanos',
      description: 'Bolivia Fitness — Suplementos y productos deportivos americanos en Santa Cruz de la Sierra, Bolivia.',
    };

    // Title
    document.title = meta.title;

    // Helper: set or create a <meta> tag
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
        el.setAttribute(attrName, attrVal.replace(/"/g, ''));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    // Helper: set or create a <link> tag
    const setLink = (rel: string, value: string) => {
      let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        document.head.appendChild(el);
      }
      el.href = value;
    };

    const canonicalUrl = `${CANONICAL_ORIGIN}${location === '/' ? '/' : location}`;

    setMeta('meta[name="description"]',          'content', meta.description);
    setMeta('meta[property="og:title"]',         'content', meta.title);
    setMeta('meta[property="og:description"]',   'content', meta.description);
    setMeta('meta[property="og:url"]',           'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]',        'content', meta.title);
    setMeta('meta[name="twitter:description"]',  'content', meta.description);

    if (meta.keywords) {
      setMeta('meta[name="keywords"]', 'content', meta.keywords);
    }

    // Canonical link
    setLink('canonical', canonicalUrl);

    // Per-page JSON-LD breadcrumb (inner pages only)
    const existingLd = document.getElementById('page-jsonld');
    if (existingLd) existingLd.remove();

    if (location !== '/') {
      const breadcrumb = buildBreadcrumb(location);
      if (breadcrumb) {
        const script = document.createElement('script');
        script.id = 'page-jsonld';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(breadcrumb);
        document.head.appendChild(script);
      }
    }
  }, [location]);

  return null;
}

// ── Breadcrumb JSON-LD per route ─────────────────────────────────────────
function buildBreadcrumb(location: string) {
  const base = CANONICAL_ORIGIN;
  const crumbs: { name: string; href: string }[] = [{ name: 'Inicio', href: '/' }];

  if (location.startsWith('/sucursales/')) {
    const id = location.replace('/sucursales/', '');
    const names: Record<string, string> = {
      banzer: 'Banzer 24 Horas', melchor: 'Melchor Pinto 24 Horas',
      utepsa: 'UTEPSA', centro: 'Centro Bolivar',
      pirai: 'Piraí', radial17: 'Radial 17/2', satelite: 'Satélite Norte',
    };
    crumbs.push({ name: 'Sucursales', href: '/sucursales' });
    if (names[id]) crumbs.push({ name: `Bolivia Fitness — ${names[id]}`, href: location });
  } else {
    const labels: Record<string, string> = {
      '/sucursales': 'Sucursales', '/precios': 'Precios y Planes',
      '/inscripcion': 'Inscríbete',
      '/suplementos': 'Bolivia Fitness', '/redes': 'Redes Sociales', '/buzon': 'Buzón',
    };
    if (labels[location]) crumbs.push({ name: labels[location], href: location });
  }

  if (crumbs.length < 2) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${base}${c.href}`,
    })),
  };
}

// ── Minimal loading fallback (invisible — just prevents layout shift) ─────
function PageFallback() {
  return <div className="min-h-screen bg-[#050505]" aria-hidden="true" />;
}

function DeferredShell() {
  const [wasFirstVisit] = useState(() => !sessionStorage.getItem('gym-intro-shown'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const introIsSkipped = params.has('no-intro');

    // Returning visitors and preview/debug sessions should never wait for the
    // optimization timer. On a first visit, load the shell while the intro is
    // still covering the page, after the browser has a free frame.
    if (introIsSkipped || !wasFirstVisit) {
      setReady(true);
      return;
    }

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const usesIdleCallback = typeof idleWindow.requestIdleCallback === 'function';
    const start = () => setReady(true);
    const idleId = usesIdleCallback
      ? idleWindow.requestIdleCallback(start, { timeout: 800 })
      : window.setTimeout(start, 350);

    return () => {
      if (usesIdleCallback && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, [wasFirstVisit]);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <MarqueeBanner />
      <Navbar />
      <MobileBottomBar />
    </Suspense>
  );
}

function DeferredFooter() {
  return (
    <Suspense fallback={null}>
      <Footer />
    </Suspense>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <>
      <ScrollToTop />
      <SeoManager />
      <Suspense fallback={<PageFallback />}>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/sucursales" component={SucursalesPage} />
          <Route path="/sucursales/:id" component={SucursalDetailPage} />
          <Route path="/buzon" component={BuzonPage} />
          <Route path="/redes" component={RedesPage} />
          <Route path="/suplementos" component={ZonaFitnessPage} />
          <Route path="/regalos" component={RegalosPage} />
          <Route path="/inscripcion" component={InscripcionPage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <div className="bg-background min-h-[100dvh] text-foreground overflow-x-hidden selection:bg-primary selection:text-black">
            <IntroAnimation />
            <DeferredShell />
            {/* pt = MarqueeBanner(2rem) + Navbar(3.5rem) = 5.5rem; pb-16 mobile = bottom bar */}
            <main className="pt-[5.5rem] pb-16 md:pb-0">
              <Router />
            </main>
            <DeferredFooter />
            <AudioPlayer />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
