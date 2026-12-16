
import { useMemo, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useStore } from "../../context/StoreContext";
import { parsePreco } from "../../utils/price";
import ProductCard from "../../components/molecules/ProductCard";
import ProductModal from "../../components/organisms/ProductModal";
import "./Marca.css";

function MarcaProdutos() {
  const { marca } = useParams();
  const { products } = useStore();

  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("padrao");
  const [detalhe, setDetalhe] = useState(null);

  const handleCloseDetalhe = useCallback(() => {
    setDetalhe(null);
  }, []);

  const nomeMarca = marca
    .split("-")
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(" ");

  const filtered = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    let lista = products.filter(
      (produto) =>
        (produto.marca || "").toLowerCase() === nomeMarca.toLowerCase()
    );

    if (termo) {
      lista = lista.filter((produto) =>
        `${produto.nome} ${produto.descricao || ""}`
          .toLowerCase()
          .includes(termo)
      );
    }

    if (ordem === "menor") {
      lista = [...lista].sort(
        (a, b) => parsePreco(a.preco) - parsePreco(b.preco)
      );
    }

    if (ordem === "maior") {
      lista = [...lista].sort(
        (a, b) => parsePreco(b.preco) - parsePreco(a.preco)
      );
    }

    if (ordem === "az") {
      lista = [...lista].sort((a, b) =>
        a.nome.localeCompare(b.nome, "pt-BR")
      );
    }

    return lista;
  }, [products, nomeMarca, busca, ordem]);

  return (
    <section className="catalog marca-catalog">
      <header className="catalog-head">
        <span className="eyebrow">Nossa loja</span>
        <h2>Produtos {nomeMarca}</h2>
        <p>Confira todos os produtos disponíveis desta marca.</p>
      </header>

      <div className="catalog-results">
        <div className="results-bar">
          <div>
            <h3>{nomeMarca}</h3>
            <span>
              {filtered.length}{" "}
              {filtered.length === 1 ? "produto" : "produtos"}
            </span>
          </div>

          <div className="results-tools">
            <input
              type="search"
              className="results-search"
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label="Buscar produto"
            />

            <select
              className="results-sort"
              value={ordem}
              onChange={(e) => setOrdem(e.target.value)}
              aria-label="Ordenar produtos"
            >
              <option value="padrao">Relevância</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
              <option value="az">Nome (A–Z)</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            {busca.trim() ? (
              <p>Nenhum produto encontrado para essa busca.</p>
            ) : (
              <>
                <p>Ainda não há produtos cadastrados para {nomeMarca}.</p>
                <p>Em breve novidades por aqui!</p>
              </>
            )}
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                produto={item}
                onOpen={() => setDetalhe(item)}
              />
            ))}
          </div>
        )}
      </div>

      {detalhe && (
        <ProductModal
          produto={detalhe}
          onClose={handleCloseDetalhe}
        />
      )}
    </section>
  );
}

export default MarcaProdutos;
