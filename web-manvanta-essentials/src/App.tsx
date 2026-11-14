import { lazy, useSyncExternalStore, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import { getCmsVersion, subscribeCms } from "@/lib/cmsLive";

import Home from "./pages/Home";

// Every other page loads on demand, so the homepage downloads only what it needs.
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const Landing = lazy(() => import("./pages/Landing"));
const Hub = lazy(() => import("./pages/Hub"));
const Guides = lazy(() => import("./pages/Guides"));
const GuidePage = lazy(() => import("./pages/GuidePage"));
const WhyManvanta = lazy(() => import("./pages/WhyManvanta"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const VisitingCard = lazy(() => import("./pages/VisitingCard"));
// The private admin panel (and its sign-in return page) never loads for visitors.
const AdminApp = lazy(() => import("./admin/AdminApp"));
const AuthCallback = lazy(() => import("./admin/AuthCallback"));

const queryClient = new QueryClient();

/** Shared by the browser app and the build-time renderer (src/entry-server.tsx). */
export const AppProviders = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

export const AppRoutes = () => {
  // Admin edits that arrive after load redraw every page with the new content (see src/lib/cmsLive.ts).
  useSyncExternalStore(subscribeCms, getCmsVersion, () => 0);
  return (
  <Routes>
    <Route path="/admin/*" element={<AdminApp />} />
    <Route path="/auth/callback" element={<AuthCallback />} />
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/food-ingredients" element={<Landing />} />
      <Route path="/industrial-chemicals" element={<Landing />} />
      <Route path="/specialty-materials" element={<Landing />} />
      <Route path="/industries" element={<Hub />} />
      <Route path="/industries/:slug" element={<Landing />} />
      <Route path="/locations" element={<Hub />} />
      <Route path="/locations/:slug" element={<Landing />} />
      <Route path="/guides" element={<Guides />} />
      <Route path="/guides/:slug" element={<GuidePage />} />
      <Route path="/why-manvanta" element={<WhyManvanta />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/visiting-card" element={<VisitingCard />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
  );
};

const App = () => (
  <AppProviders>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
