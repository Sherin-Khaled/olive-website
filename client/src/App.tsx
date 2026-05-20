import { Switch, Route, useLocation as useWouterLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { InquiryProvider } from "@/lib/InquiryContext";
import { SiteShell } from "@/components/site/SiteShell";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import PageLoader from "@/components/shared/PageLoader";

const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/Home"));
const ProductsPage = lazy(() => import("@/pages/ProductsPage"));
const Catalog = lazy(() => import("@/pages/Catalog"));
const About = lazy(() => import("@/pages/About"));
const Packaging = lazy(() => import("@/pages/Packaging"));
const Export = lazy(() => import("@/pages/Export"));
const Contact = lazy(() => import("@/pages/Contact"));
const Quality = lazy(() => import("@/pages/Quality"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Inquiry = lazy(() => import("@/pages/Inquiry"));
const ProductDetails = lazy(() => import("@/pages/ProductDetails"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));

function Router() {
  return (
    <Suspense fallback={<div className="min-h-[calc(100vh-4rem)]" aria-hidden="true" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/products" component={ProductsPage} />
        <Route path="/product/:id" component={ProductDetails} />
        <Route path="/catalog" component={Catalog} />
        <Route path="/packaging" component={Packaging} />
        <Route path="/export" component={Export} />
        <Route path="/about" component={About} />
        <Route path="/quality" component={Quality} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/contact" component={Contact} />
        <Route path="/inquiry" component={Inquiry} />
        <Route path="/privacy">{() => <LegalPage type="privacy" />}</Route>
        <Route path="/terms">{() => <LegalPage type="terms" />}</Route>
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  const [location] = useWouterLocation();
  const prevLocation = useRef(location);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // show loader briefly when location changes (simulates a reload)
    if (prevLocation.current !== location) {
      setLoading(true);
      prevLocation.current = location;
      const t = setTimeout(() => setLoading(false), 700);
      return () => clearTimeout(t);
    }
    return;
  }, [location]);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <InquiryProvider>
          <TooltipProvider>
            <Toaster />
            <SiteShell>
              <PageLoader visible={loading} />
              <Router />
            </SiteShell>
          </TooltipProvider>
        </InquiryProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
