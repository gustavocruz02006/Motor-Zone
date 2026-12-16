import { useEffect, useState } from "react";
import { useStore } from "../../../context/StoreContext";
import "./ProductModal.css";

const ProductModal = ({ produto, onClose }) => {
  const { storeConfig, addToCart } = useStore();
  const tamanhos = produto.tamanhos || [];
  const precisaTamanho = tamanhos.length > 0;

  const [tamanho, setTamanho] = useState(null);
  const [erroImagem, setErroImagem] = useState(false);
  const [adicionado, setAdicionado] = useState(false);

  // Fecha com ESC e trava a rolagem da página enquanto o modal estiver aberto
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

  useEffect(() => {
    if (!adicionado) return;
    const t = setTimeout(() => setAdicionado(false), 1600);
    return () => clearTimeout(t);
  }, [adicionado]);

  const podeComprar =
    produto.disponivel && storeConfig.lojaAberta && (!precisaTamanho || tamanho);

  let labelSacola = "Adicionar à sacola";
  if (!produto.disponivel) labelSacola = "Indisponível";
  else if (!storeConfig.lojaAberta) labelSacola = "Loja fechada";
  else if (precisaTamanho && !tamanho) labelSacola = "Escolha um tamanho";
  else if (adicionado) labelSacola = "Adicionado ✓";

  const handleAddCart = () => {
    addToCart(produto, tamanho);
    setAdicionado(true);
  };

  const handleOrder = () => {
    const tamanhoTxt = tamanho ? ` - tamanho ${tamanho}` : "";
    const text = `${storeConfig.mensagemWhatsapp} ${produto.nome}${tamanhoTxt} (R$ ${produto.preco})`;
    const url = `https://wa.me/${storeConfig.whatsapp || ""}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pm-overlay" onClick={onClose} role="presentation">
      <div
        className="pm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="pm-close" onClick={onClose} aria-label="Fechar detalhes">
          ×
        </button>

        <div className="pm-media">
          {produto.imagem && !erroImagem ? (
            <img src={produto.imagem} alt={produto.nome} onError={() => setErroImagem(true)} />
          ) : (
            <div className="pm-fallback" aria-hidden="true">
              {produto.nome.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="pm-info">
          <span className="pm-cat">{produto.categoria}</span>
          <h2 id="pm-title">{produto.nome}</h2>

          {produto.descricao && <p className="pm-desc">{produto.descricao}</p>}

          {precisaTamanho && (
            <div className="pm-sizes">
              <span>Tamanho</span>
              <div>
                {tamanhos.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`pm-size${tamanho === t ? " active" : ""}`}
                    aria-pressed={tamanho === t}
                    onClick={() => setTamanho(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="pm-price">
            <small>R$</small> {produto.preco}
          </p>

          <div className="pm-actions">
            <button
              type="button"
              className="pm-btn primary"
              disabled={!podeComprar}
              onClick={handleAddCart}
            >
              {labelSacola}
            </button>
            <button
              type="button"
              className="pm-btn secondary"
              disabled={!podeComprar}
              onClick={handleOrder}
            >
              Pedir só este no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
