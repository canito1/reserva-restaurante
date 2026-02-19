import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/context/ThemeContext";
import Index from "./pages/Index";
import Reservar from "./pages/Reservar";
import Contacto from "./pages/Contacto";
import Mesas from "./pages/Mesas";
import NotFound from "./pages/NotFound";

const App = () => (
  <ThemeProvider>
    <>
      <Toaster position="top-right" />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/reservar" element={<Reservar />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/mesas" element={<Mesas />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  </ThemeProvider>
);

export default App;

