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
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBottomBar from '@/components/MobileBottomBar';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);
  return null;
}

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <ScrollToTop />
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
            <FloatingWhatsApp />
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