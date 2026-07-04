import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AnimatedBackground from "./components/AnimatedBackground";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import ThumbnailPortfolio from "./pages/ThumbnailPortfolio.tsx";
import Contact from "./pages/Contact.tsx";
import AdminConsole from "./pages/AdminConsole.tsx";
import { EditingPortfolio, AnimationsPortfolio } from "./pages/PortfolioPage.tsx";
import { useThemeSettings } from "./hooks/useThemeSettings";

const ThemeApplier = () => {
  useThemeSettings();
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ThemeApplier />
      <AnimatedBackground />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio/thumbnails" element={<ThumbnailPortfolio />} />
          <Route path="/portfolio/editing" element={<EditingPortfolio />} />
          <Route path="/portfolio/animations" element={<AnimationsPortfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/adminconsole" element={<AdminConsole />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
