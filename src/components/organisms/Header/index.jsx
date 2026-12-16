
import { useStore } from "../../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#produtos", label: "Produtos" },
  { href: "#sobre", label: "Sobre nós" },
];

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 10 9-7 9 7" />
    <path d="M5 9v11h14V9" />
    <path d="M9 20v-6h6v6" />
  </svg>
);

const ProductsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
    <circle cx="10" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
  </svg>
);

const Header = ({ currentView, onNavigate, onOpenCart }) => {
  const { storeConfig, cartCount } = useStore();
  const navigate = useNavigate();

  const goToSection = (section) => {
    onNavigate("store");
    navigate(`/#${section}`);
  };

  return (
    <>
      {storeConfig.avisoTopo && (
        <div className="top-bar">
          {storeConfig.avisoTopo}
          {!storeConfig.lojaAberta && " • (Loja temporariamente fechada)"}
        </div>
      )}

      <header className="site-header">
        <button
          type="button"
          className="logo"
          onClick={() => {
            onNavigate("store");
            navigate("/");
          }}
          aria-label="Ir para a página inicial"
        >
          <img
            src={storeConfig.logo}
            alt={`Logo ${storeConfig.nomeEstabelecimento}`}
          />
        </button>

        <nav className="site-nav">
          {currentView === "store" && (
            <>
              {links.map((link) =>
                link.label === "Início" ? (
                  <button
                    key={link.href}
                    type="button"
                    className="nav-link"
                    onClick={() => goToSection("inicio")}
                  >
                    {link.label}
                  </button>
                ) : (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                )
              )}

              <button
                type="button"
                className="cart-toggle"
                onClick={onOpenCart}
                aria-label={`Abrir sacola (${cartCount} ${cartCount === 1 ? "item" : "itens"})`}
              >
                <CartIcon />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            className="admin-toggle"
            onClick={() =>
              onNavigate(currentView === "store" ? "admin" : "store")
            }
          >
            {currentView === "store" ? "Painel Admin" : "Ver Loja"}
          </button>
        </nav>
      </header>

      {currentView !== "admin" && (
        <nav className="mobile-bottom-nav" aria-label="Navegação principal">
          <button
            type="button"
            className={`mobile-nav-item ${currentView === "store" ? "active" : ""}`}
            onClick={() => goToSection("inicio")}
          >
            <HomeIcon />
            <span>Início</span>
          </button>

          <button
            type="button"
            className="mobile-nav-item"
            onClick={() => goToSection("produtos")}
          >
            <ProductsIcon />
            <span>Produtos</span>
          </button>

          <button
            type="button"
            className="mobile-nav-item"
            onClick={onOpenCart}
          >
            <span className="mobile-cart-icon">
              <CartIcon />
              {cartCount > 0 && (
                <span className="mobile-cart-badge">{cartCount}</span>
              )}
            </span>
            <span>Sacola</span>
          </button>

          <button
            type="button"
            className={`mobile-nav-item ${currentView === "account" ? "active" : ""}`}
            onClick={() => onNavigate("account")}
          >
            <UserIcon />
            <span>Conta</span>
          </button>
        </nav>
      )}
    </>
  );
};

export default Header;
