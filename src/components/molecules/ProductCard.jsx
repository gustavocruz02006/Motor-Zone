import { useEffect, useState } from "react";
import { useStore } from "../../context/StoreContext";
import "./ProductCard.css";

const ProductCard = ({ produto, onOpen }) => {
  const { storeConfig, addToCart } = useStore();
  const [erroImagem, setErroImagem] = useState(false);
  const [adicionado, setAdicionado] = useState(false);

  const { nome, descricao, preco, categoria, imagem, disponivel } = produto;
  const tamanhos = produto.tamanhos || [];
  const temTamanhos = tamanhos.length > 0;
  const podeComprar = disponivel && storeConfig.lojaAberta;

  useEffect(() => {
    if (!adicionado) return;
    const t = setTimeout(() => setAdicionado(false), 1400);
    return () => clearTimeout(t);
  }, [adicionado]);

  const handleAdd = () => {
    // Produto com tamanho precisa de escolha no detalhe antes de ir para a sacola
    if (temTamanhos) return onOpen();
    addToCart(produto);
    setAdicionado(true);
  };

  let label = "Adicionar à sacola";
  if (!disponivel) label = "Indisponível";
  else if (!storeConfig.lojaAberta) label = "Loja fechada";
  else if (temTamanhos) label = "Escolher tamanho";
  else if (adicionado) label = "Adicionado ✓";

  return (
    <article className={`product-card${disponivel ? "" : " is-unavailable"}`}>
      <button
        type="button"
        className="product-media"
        onClick={onOpen}
        aria-label={`Ver detalhes de ${nome}`}
      >
        {imagem && !erroImagem ? (
          <img src={imagem} alt="" loading="lazy" onError={() => setErroImagem(true)} />
        ) : (
          <div className="product-media-fallback" aria-hidden="true">
            {nome.charAt(0).toUpperCase()}
          </div>
        )}

        <span className="product-tag">{categoria}</span>
        {!disponivel && <span className="product-status">Esgotado</span>}
      </button>

      <div className="product-body">
        <h3 className="product-title">{nome}</h3>
        {descricao && <p className="product-desc">{descricao}</p>}

        <div className="product-footer">
          <p className="product-price">
            <small>R$</small> {preco}
          </p>

          <button
            type="button"
            className={`product-btn${adicionado ? " is-added" : ""}`}
            disabled={!podeComprar}
            onClick={handleAdd}
          >
            {label}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
