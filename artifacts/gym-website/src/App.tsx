import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import SucursalesPage from '@/pages/SucursalesPage';
import SucursalDetailPage from '@/pages/SucursalDetailPage';
import HomePage from '@/pages/HomePage';
import PreciosPage from '@/pages/PreciosPage';
import BuzonPage from '@/pages/BuzonPage';
import RedesPage from '@/pages/RedesPage';
import NutricionistaPage from '@/pages/NutricionistaPage';
import ZonaFitnessPage from '@/pages/ZonaFitnessPage';
import InscripcionPage from '@/pages/InscripcionPage';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { useEffect } from 'react';

import IntroAnimation from '@/components/IntroAnimation';
import MarqueeBanner from '@/components/MarqueeBanner';
import AudioPlayer from '@/components/AudioPlayer';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomBar from '@/components/MobileBottomBar';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'AESGYM Bolivia | Gimnasios en Santa Cruz',
    description: 'Entrena en AESGYM Bolivia: 7 sucursales, planes de membresía, atletas y comunidad fitness en Santa Cruz de la Sierra.',
  },
  '/sucursales': {
    title: 'Sucursales AESGYM | Gimnasios en Santa Cruz',
    description: 'Encuentra tu sucursal AESGYM en Santa Cruz: horarios, teléfonos, WhatsApp, fotos y cómo llegar.',
  },
  '/precios': {
    title: 'Precios y planes AESGYM Bolivia',
    description: 'Compara planes mensuales, trimestrales, semestrales y anuales de AESGYM en Santa Cruz de la Sierra.',
  },
  '/inscripcion': {
    title: 'Inscríbete a AESGYM Bolivia',
    description: 'Elige tu sucursal y plan AESGYM. Envíanos tus datos por WhatsApp y comienza a entrenar en Santa Cruz.',
  },
  '/nutricionista': {
    title: 'Nutricionista AESGYM | Planes y resultados',
    description: 'Conoce el servicio de nutrición AESGYM y recibe orientación para alcanzar tus objetivos de fitness.',
  },
  '/suplementos': {
    title: 'Suplementos deportivos | Zona Fitness AESGYM',
    description: 'Encuentra suplementos deportivos y productos de nutrición en Zona Fitness, disponible en AESGYM Bolivia.',
  },
  '/redes': {
    title: 'Redes sociales AESGYM Bolivia',
    description: 'Sigue a AESGYM Bolivia en redes sociales y descubre entrenamientos, atletas, promociones y novedades.',
  },
  '/buzon': {
    title: 'Buzón de sugerencias AESGYM',
    description: 'Comparte tu opinión y ayúdanos a mejorar tu experiencia en AESGYM Bolivia.',
  },
};

function SeoManager() {
  const [location] = useLocation();

  useEffect(() => {
    const meta = pageMeta[location] ?? {
      title: 'AESGYM Bolivia | Bodybuilding Training Center',
      description: 'AESGYM Bolivia, gimnasios y entrenamiento en Santa Cruz de la Sierra.',
    };
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${location === '/' ? '/' : location}`;
  }, [location]);

  return null;
}
const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <ScrollToTop />
      <SeoManager />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/sucursales" component={SucursalesPage} />
        <Route path="/sucursales/:id" component={SucursalDetailPage} />
        <Route path="/precios" component={PreciosPage} />
        <Route path="/buzon" component={BuzonPage} />
        <Route path="/redes" component={RedesPage} />
        <Route path="/nutricionista" component={NutricionistaPage} />
        <Route path="/suplementos" component={ZonaFitnessPage} />
        <Route path="/inscripcion" component={InscripcionPage} />
        <Route component={NotFound} />
      </Switch>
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