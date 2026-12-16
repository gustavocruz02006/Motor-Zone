
import { useState } from "react";
import { StoreProvider } from "./context/StoreContext";
import { Routes, Route } from "react-router-dom";

import NotFound from "./Pages/NotFound/index.jsx";

import MarcaProdutos from "./Pages/MarcaProdutos/MarcaProdutos.jsx";
import Header from "./components/organisms/Header";
import Carousel from "./components/organisms/Carousel";
import Benefits from "./components/organisms/Benefits/index.jsx";
import CarouselVideos from "./components/organisms/CarouselVideos/index.jsx";
import ProductList from "./components/molecules/ProductList.jsx";
import Footer from "./components/organisms/Footer/index.jsx";
import WhatsAppFloat from "./components/organisms/WhatsAppFloat";
import CartDrawer from "./components/organisms/CartDrawer";
import AdminPanel from "./components/organisms/AdminPanel/index.jsx";
import Marcas from "./components/organisms/Marcas.jsx/index.jsx";
import Account from "./components/organisms/Account";
import "./App.css";

function AppContent() {
  const [view, setView] = useState("store");
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Header
        currentView={view}
        onNavigate={setView}
        onOpenCart={() => setCartOpen(true)}
      />

      {view === "admin" ? (
        <AdminPanel onBackToStore={() => setView("store")} />
      ) : view === "account" ? (
        <Account />
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              <div id="inicio">
                <Carousel />
                <Benefits />
                <CarouselVideos />

                <section id="marcas">
                  <Marcas />
                </section>

                <section id="produtos">
                  <ProductList />
                </section>
              </div>
            }
          />

          <Route
              path="/marcas/:marca"
              element={<MarcaProdutos />}
            />
          
            <Route path="*" element={<NotFound />} />

          </Routes>
      )}

      {cartOpen && (
        <CartDrawer onClose={() => setCartOpen(false)} />
      )}

      {view === "store" && <WhatsAppFloat />}

      {view === "store" && <Footer />}
    </>
  );
}

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
