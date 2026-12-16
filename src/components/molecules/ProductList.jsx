import { useCallback, useMemo, useState } from "react";
import { useStore } from "../../context/StoreContext";
import { parsePreco } from "../../utils/price";
import CategoryCarousel from "../organisms/CategoryCarousel";
import ProductModal from "../organisms/ProductModal";
import ProductCard from "./ProductCard";
import "./ProductList.css";

const TODAS = "Todas";

export default function ProductList() {
  const { products, categories: storeCategories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState(TODAS);
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("padrao");
  const [detalhe, setDetalhe] = useState(null);

  const handleCloseDetalhe = useCallback(() => setDetalhe(null), []);

  // Capa: a definida no admin ou, se não houver, a foto do primeiro produto da categoria
  const categorias = useMemo(() => {
    const capaDe = (lista) => lista.find((p) => p.imagem)?.imagem || null;

    const todas = { nome: TODAS, imagem: null, isAll: true, total: products.length };

    const porCategoria = storeCategories.map((c) => {
      const itens = products.filter((p) => p.categoria === c.nome);
      return { nome: c.nome, imagem: c.imagem || capaDe(itens), total: itens.length };
    });

    return [todas, ...porCategoria];
  }, [products, storeCategories]);

  // Se a categoria selecionada foi renomeada/excluída, volta para "Todas"
  const ativa = categorias.some((c) => c.nome === selectedCategory)
    ? selectedCategory
    : TODAS;

  const filtered = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    let lista =
      ativa === TODAS ? products : products.filter((p) => p.categoria === ativa);

    if (termo) {
      lista = lista.filter((p) =>
        `${p.nome} ${p.descricao || ""} ${p.categoria}`.toLowerCase().includes(termo)
      );
    }

    if (ordem === "menor") lista = [...lista].sort((a, b) => parsePreco(a.preco) - parsePreco(b.preco));
    if (ordem === "maior") lista = [...lista].sort((a, b) => parsePreco(b.preco) - parsePreco(a.preco));
    if (ordem === "az") lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

    return lista;
  }, [products, ativa, busca, ordem]);

  function handleSelect(nome) {
    setSelectedCategory(nome);
    document
      .getElementById("resultados")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="produtos" className="catalog">
      <header className="catalog-head">
        <span className="eyebrow">Catálogo</span>
        <h2>Escolha uma categoria</h2>
        <p>Toque em uma categoria para ver todos os produtos dela.</p>
      </header>

      <CategoryCarousel categories={categorias} selected={ativa} onSelect={handleSelect} />

      <div id="resultados" className="catalog-results">
        <div className="results-bar">
          <div>
            <h3>{ativa === TODAS ? "Todos os produtos" : ativa}</h3>
            <span>
              {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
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

            {ativa !== TODAS && (
              <button
                type="button"
                className="results-clear"
                onClick={() => setSelectedCategory(TODAS)}
              >
                Ver todas as categorias ✕
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            {busca.trim() ? (
              <p>Nenhum produto encontrado para “{busca.trim()}”.</p>
            ) : (
              <>
                <p>Ainda não há produtos nesta categoria.</p>
                <p>Em breve novidades por aqui!</p>
              </>
            )}
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((item) => (
              <ProductCard key={item.id} produto={item} onOpen={() => setDetalhe(item)} />
            ))}
          </div>
        )}
      </div>

      {detalhe && <ProductModal produto={detalhe} onClose={handleCloseDetalhe} />}
    </section>
  );
}
