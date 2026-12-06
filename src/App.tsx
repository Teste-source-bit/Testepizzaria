import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { usePageSeo } from './lib/seo';
import Home from './pages/Home';
import Cardapio from './pages/Cardapio';
import SobreEEntrega from './pages/SobreEEntrega';
// ab:imports

export default function App() {
  usePageSeo();
  return (
    <div className="flex min-h-screen flex-col" data-ab-id="app">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route index element={<Home />} />
          <Route path="/cardapio" element={<Cardapio />} />
          <Route path="/sobre-e-entrega" element={<SobreEEntrega />} />
          {/* ab:routes */}
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
