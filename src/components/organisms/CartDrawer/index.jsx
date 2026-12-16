import { useEffect } from "react";
import { useStore } from "../../../context/StoreContext";
import { formatBRL, parsePreco } from "../../../utils/price";
import "./CartDrawer.css";

const CartDrawer = ({ onClose }) => {
  const { cart, changeQty, removeFromCart, clearCart, storeConfig } = useStore();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowAnterior;
    };
  }, [onClose]);

  const totalItens = cart.reduce((soma, i) => soma + i.qtd, 0);
  const total = cart.reduce((soma, i) => soma + parsePreco(i.preco) * i.qtd, 0);
  const podeEnviar = cart.length > 0 && storeConfig.lojaAberta && !!storeConfig.whatsapp;

  const enviarPedido = () => {
    const linhas = cart.map((i) => {
      const tam = i.tamanho ? ` (tamanho ${i.tamanho})` : "";
      return `- ${i.qtd}x ${i.nome}${tam}: R$ ${formatBRL(parsePreco(i.preco) * i.qtd)}`;
    });
    const text = `Olá! Gostaria de fazer o seguinte pedido:\n\n${linhas.join(
      "\n"
    )}\n\nTotal: R$ ${formatBRL(total)}`;
    const url = `https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="cart-overlay" onClick={onClose} role="presentation">
      <aside
        className="cart"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="cart-head">
          <h2 id="cart-title">Sacola ({totalItens})</h2>
          <button type="button" className="cart-close" onClick={onClose} aria-label="Fechar sacola">
            ×
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Sua sacola está vazia.</p>
            <p>Adicione produtos para montar seu pedido.</p>
          </div>
        ) : (
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.key} className="cart-item">
                <div className="cart-thumb">
                  {item.imagem ? (
                    <img src={item.imagem} alt="" />
                  ) : (
                    <span>{item.nome.charAt(0).toUpperCase()}</span>
                  )}
                </div>

                <div className="cart-info">
                  <strong>{item.nome}</strong>
                  {item.tamanho && <small>Tamanho {item.tamanho}</small>}
                  <span className="cart-unit">R$ {item.preco} cada</span>

                  <div className="cart-qty">
                    <button type="button" onClick={() => changeQty(item.key, -1)} aria-label="Diminuir quantidade">
                      −
                    </button>
                    <span>{item.qtd}</span>
                    <button type="button" onClick={() => changeQty(item.key, 1)} aria-label="Aumentar quantidade">
                      +
                    </button>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeFromCart(item.key)}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="cart-foot">
          <div className="cart-total">
            <span>Total</span>
            <strong>R$ {formatBRL(total)}</strong>
          </div>

          <button type="button" className="cart-send" disabled={!podeEnviar} onClick={enviarPedido}>
            {storeConfig.lojaAberta ? "Finalizar pedido no WhatsApp" : "Loja fechada no momento"}
          </button>

          {cart.length > 0 && (
            <button type="button" className="cart-clear" onClick={clearCart}>
              Esvaziar sacola
            </button>
          )}
        </footer>
      </aside>
    </div>
  );
};

export default CartDrawer;
