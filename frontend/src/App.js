import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Toaster } from "./components/ui/sonner";
import { LangProvider } from "./lib/i18n";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import NewsList from "./pages/NewsList";
import Article from "./pages/Article";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import U23Calendar from "./pages/U23Calendar";

const SmoothScroll = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 } });
    window.__lenis = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => window.__lenis?.scrollTo(el, { offset: -90 }), 120);
    } else {
      window.__lenis?.scrollTo(0, { immediate: true });
    }
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <LangProvider>
      <BrowserRouter basename={process.env.PUBLIC_URL || undefined}>
        <SmoothScroll />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/actualites" element={<NewsList />} />
          <Route path="/actualites/:id" element={<Article />} />
          <Route path="/equipes-nationales/mauritanie-u-23/*" element={<U23Calendar />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <Footer />
        <Toaster theme="dark" position="bottom-right" />
      </BrowserRouter>
    </LangProvider>
  );
}

export default App;
