import { lazy, Suspense, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

import IntroAnimation from '@/components/IntroAnimation';
import MarqueeBanner from '@/components/MarqueeBanner';
import AudioPlayer from '@/components/AudioPlayer';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomBar from '@/components/MobileBottomBar';

// ── Lazy-loaded pages (code-split per route) ──────────────────────────────
// Each page is loaded only when the user navigates to it, shrinking the
// initial JS bundle from ~all pages to just the home page + shell.
const HomePage           = lazy(() => import('@/pages/HomePage'));
const SucursalesPage     = lazy(() => import('@/pages/SucursalesPage'));
const SucursalDetailPage = lazy(() => import('@/pages/SucursalDetailPage'));
const PreciosPage        = lazy(() => import('@/pages/PreciosPage'));
const BuzonPage          = lazy(() => import('@/pages/BuzonPage'));
const RedesPage          = lazy(() => import('@/pages/RedesPage'));
const NutricionistaPage  = lazy(() => import('@/pages/NutricionistaPage'));
const ZonaFitnessPage    = lazy(() => import('@/pages/ZonaFitnessPage'));
const RegalosPage        = lazy(() => import('@/pages/RegalosPage'));
const InscripcionPage    = lazy(() => import('@/pages/InscripcionPage'));
const SuperShowPage      = lazy(() => import('@/pages/SuperShowPage'));
const NotFound           = lazy(() => import('@/pages/not-found'));

// Canonical origin — update to your production domain when deploying
const CANONICAL_ORIGIN = 'https://aesgymbolivia.com';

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
    title: 'AESGYM Bolivia | Gimnasios en Santa Cruz de la Sierra',
    description: 'Entrena en AESGYM Bolivia: 7 sucursales, planes desde 200 Bs, atletas y comunidad fitness en Santa Cruz de la Sierra.',
    keywords: 'gimnasio Santa Cruz, gym Bolivia, AESGYM, bodybuilding Bolivia, entrenamiento Santa Cruz',
  },
  '/sucursales': {
    title: 'Sucursales AESGYM | 7 Gimnasios en Santa Cruz',
    description: 'Encuentra tu sucursal AESGYM en Santa Cruz: Banzer, Melchor Pinto, UTEPSA, Centro, Piraí, Radial 17 y Satélite Norte. Horarios, teléfonos y cómo llegar.',
    keywords: 'sucursales AESGYM, gimnasios Santa Cruz, gym Santa Cruz dirección',
  },
  '/precios': {
    title: 'Precios y Planes AESGYM Bolivia — Desde 200 Bs',
    description: 'Planes mensuales, trimestrales, semestrales y anuales de AESGYM en Santa Cruz. Plan mensual desde 200 Bs. Compara y elige el mejor para ti.',
    keywords: 'precios gym Bolivia, membresía gimnasio Santa Cruz, planes gym Bolivia',
  },
  '/inscripcion': {
    title: 'Inscríbete en AESGYM Bolivia — Empieza Hoy',
    description: 'Elige tu sucursal y plan AESGYM. Inscripción rápida por WhatsApp. Más de 7 sucursales en Santa Cruz de la Sierra, Bolivia.',
    keywords: 'inscripcion gym Bolivia, unirse AESGYM, membresía AESGYM',
  },
  '/nutricionista': {
    title: 'Nutricionista Deportivo | AESGYM Bolivia',
    description: 'Servicio de nutrición deportiva en AESGYM Bolivia. Planes personalizados para alcanzar tus objetivos de fitness y rendimiento.',
    keywords: 'nutricionista Santa Cruz, nutrición deportiva Bolivia, nutricionista gym',
  },
  '/suplementos': {
    title: 'Suplementos Deportivos | Zona Fitness AESGYM',
    description: 'Proteínas, creatina, aminoácidos y suplementos deportivos disponibles en Zona Fitness AESGYM Bolivia. Las mejores marcas al mejor precio.',
    keywords: 'suplementos deportivos Bolivia, proteína Santa Cruz, creatina Bolivia',
  },
  '/regalos': {
    title: 'Regalos Gratis | Zona Fitness AESGYM Bolivia',
    description: 'Con cada compra en Zona Fitness AESGYM Bolivia llevás un regalo gratis. Poleras, shakers, gorras y más. Válido en las 7 sucursales de Santa Cruz.',
    keywords: 'regalo gratis gym Bolivia, promo AESGYM, shaker gratis Santa Cruz',
  },
  '/redes': {
    title: 'Redes Sociales AESGYM Bolivia | Instagram y TikTok',
    description: 'Sigue a AESGYM Bolivia en Instagram, TikTok y Facebook. Entrenamientos, atletas, promociones y novedades del mejor gym de Santa Cruz.',
    keywords: 'AESGYM instagram, AESGYM tiktok, redes sociales gym Bolivia',
  },
  '/buzon': {
    title: 'Buzón de Sugerencias | AESGYM Bolivia',
    description: 'Comparte tu opinión y ayúdanos a mejorar tu experiencia en AESGYM Bolivia. Tu feedback es importante para nosotros.',
  },
};

// ── SEO Manager: updates <head> on every route change ────────────────────
function SeoManager() {
  const [location] = useLocation();

  useEffect(() => {
    const meta = pageMeta[location] ?? {
      title: 'AESGYM Bolivia | Bodybuilding Training Center',
      description: 'AESGYM Bolivia — Gimnasios y entrenamiento en Santa Cruz de la Sierra, Bolivia.',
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
    if (names[id]) crumbs.push({ name: `AESGYM ${names[id]}`, href: location });
  } else {
    const labels: Record<string, string> = {
      '/sucursales': 'Sucursales', '/precios': 'Precios y Planes',
      '/inscripcion': 'Inscríbete', '/nutricionista': 'Nutricionista',
      '/suplementos': 'Zona Fitness', '/redes': 'Redes Sociales', '/buzon': 'Buzón',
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
          <Route path="/precios" component={PreciosPage} />
          <Route path="/buzon" component={BuzonPage} />
          <Route path="/redes" component={RedesPage} />
          <Route path="/nutricionista" component={NutricionistaPage} />
          <Route path="/suplementos" component={ZonaFitnessPage} />
          <Route path="/regalos" component={RegalosPage} />
          <Route path="/inscripcion" component={InscripcionPage} />
          <Route path="/super-show" component={SuperShowPage} />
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
            <MarqueeBanner />
            <Navbar />
            {/* pt = MarqueeBanner(2rem) + Navbar(3.5rem) = 5.5rem; pb-16 mobile = bottom bar */}
            <main className="pt-[5.5rem] pb-16 md:pb-0">
              <Router />
            </main>
            <Footer />
            <MobileBottomBar />
            <AudioPlayer />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
