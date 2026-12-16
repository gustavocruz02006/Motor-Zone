import { useStore } from "../../../context/StoreContext";
import "./Header.css";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#produtos", label: "Produtos" },
  { href: "#sobre", label: "Sobre nós" },
];

const Header = ({ currentView, onNavigate, onOpenCart }) => {
  const { storeConfig, cartCount } = useStore();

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
          onClick={() => onNavigate("store")}
          aria-label="Ir para a página inicial"
        >
          <img src={storeConfig.logo} alt={`Logo ${storeConfig.nomeEstabelecimento}`} />
        </button>

        <nav className="site-nav">
          {currentView === "store" &&
            links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}

          {currentView === "store" && (
            <button
              type="button"
              className="cart-toggle"
              onClick={onOpenCart}
              aria-label={`Abrir sacola (${cartCount} ${cartCount === 1 ? "item" : "itens"})`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          )}

          <button
            type="button"
            className="admin-toggle"
            onClick={() => onNavigate(currentView === "admin" ? "store" : "admin")}
          >
            {currentView === "admin" ? "Ver Loja" : "Painel Admin"}
          </button>
        </nav>
      </header>
    </>
  );
};

export default Header;
