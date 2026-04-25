import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { SiteShell } from "@/components/site/SiteShell";

import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ProductsPage from "@/pages/ProductsPage";
import Catalog from "@/pages/Catalog";
import About from "@/pages/About";
import Packaging from "@/pages/Packaging";
import Export from "@/pages/Export";
import Contact from "@/pages/Contact";
import Quality from "@/pages/Quality";
import Gallery from "@/pages/Gallery";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={ProductsPage} />
      <Route path="/catalog" component={Catalog} />
      <Route path="/packaging" component={Packaging} />
      <Route path="/export" component={Export} />
      <Route path="/about" component={About} />
      <Route path="/quality" component={Quality} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <SiteShell>
            <Router />
          </SiteShell>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
