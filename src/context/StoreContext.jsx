import { createContext, useContext, useEffect, useState, useMemo } from "react";
import defaultLogo from "../assets/logo-transparent.png";
import { categoriasIniciais, produtosIniciais } from "../data/catalog";


const StoreContext = createContext(null);

const PRODUCTS_KEY = "motorzone_products_v2";
const CONFIG_KEY = "motorzone_config_v1";

// Catálogo antigo removido do navegador (uma única vez por visita)
const CHAVES_ANTIGAS = ["motorzone_products_v1", "motorzone_categories", "motorzone_cart_v1"];
try {
  CHAVES_ANTIGAS.forEach((chave) => localStorage.removeItem(chave));
} catch {
  // armazenamento indisponível: segue sem limpar
}
const CART_KEY = "motorzone_cart_v2";
const CATEGORIES_KEY = "motorzone_categories_v2";

const defaultConfig = {
  nomeEstabelecimento: "Motor Zone",
  whatsapp: "85987654321",
  logo: defaultLogo,
  descricao: "Acessórios, capacetes e equipamentos para motociclistas.",
  endereco: "Av. Principal, 1000 - Centro",
  horarioFuncionamento: "Seg a Sex: 08h às 18h | Sáb: 08h às 13h",
  instagram: "@motorzone",
  email: "contato@motorzone.com.br",
  lojaAberta: true,
  mensagemWhatsapp: "Olá! Tenho interesse no produto:",
  avisoTopo: "Frete grátis em compras acima de R$ 299,99!",
};

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);

    if (saved) {
      const produtosSalvos = JSON.parse(saved);

      return produtosSalvos.map((produto) => {
        const produtoOriginal = produtosIniciais.find(
          (item) => item.codigo === produto.codigo
        );

        return {
          ...produto,
          marca: produto.marca || produtoOriginal?.marca || "",
        };
      });
    }

    return produtosIniciais;
  } catch {
    return produtosIniciais;
  }
});

const [categories, setCategories] = useState(() => {
  try {
    const saved = localStorage.getItem(CATEGORIES_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // categorias salvas inválidas: usa as padrão
  }
  return categoriasIniciais;
});

useEffect(() => {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}, [categories]);

const sortedCategories = useMemo(
  () => [...categories].sort((a, b) => a.ordem - b.ordem),
  [categories]
);

const normalize = (s) => s.trim().toLowerCase();

const validateName = (nome, ignoreId = null) => {
  const clean = nome.trim();
  if (!clean) return "Digite um nome para a categoria.";
  const exists = categories.some(
    (c) => c.id !== ignoreId && normalize(c.nome) === normalize(clean)
  );
  if (exists) return "Já existe uma categoria com esse nome.";
  return null;
};

const addCategory = (nome) => {
  const error = validateName(nome);
  if (error) return { ok: false, error };
  const ordem = categories.length
    ? Math.max(...categories.map((c) => c.ordem)) + 1
    : 0;
  setCategories((prev) => [
    ...prev,
    { id: `cat_${Date.now()}`, nome: nome.trim(), ordem },
  ]);
  return { ok: true };
};

const updateCategory = (id, nome, imagem) => {
  const error = validateName(nome, id);
  if (error) return { ok: false, error };
  const old = categories.find((c) => c.id === id);
  const novo = nome.trim();
  setCategories((prev) =>
    prev.map((c) =>
      c.id === id
        ? { ...c, nome: novo, ...(imagem !== undefined ? { imagem: imagem.trim() } : {}) }
        : c
    )
  );
  
  if (old && old.nome !== novo) {
    setProducts((prev) =>
      prev.map((p) => (p.categoria === old.nome ? { ...p, categoria: novo } : p))
    );
  }
  return { ok: true };
};

const removeCategory = (id) => {
  const cat = categories.find((c) => c.id === id);
  if (!cat) return { ok: false, error: "Categoria não encontrada." };
  const emUso = products.filter((p) => p.categoria === cat.nome).length;
  if (emUso > 0) {
    return {
      ok: false,
      error: `Há ${emUso} produto(s) nesta categoria. Mova ou exclua esses produtos antes.`,
    };
  }
  setCategories((prev) => prev.filter((c) => c.id !== id));
  return { ok: true };
};

const moveCategory = (id, direction) => {
  const list = [...sortedCategories];
  const i = list.findIndex((c) => c.id === id);
  const j = i + direction;
  if (i < 0 || j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  setCategories(list.map((c, idx) => ({ ...c, ordem: idx })));
};

  const [storeConfig, setStoreConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(CONFIG_KEY);
      if (!saved) return defaultConfig;
      const parsed = { ...defaultConfig, ...JSON.parse(saved) };
      if (!String(parsed.logo || "").startsWith("data:")) parsed.logo = defaultConfig.logo;
      return parsed;
    } catch {
      return defaultConfig;
    }
  });

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(storeConfig));
    document.title = storeConfig.nomeEstabelecimento || "Motor Zone";
  }, [storeConfig]);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((soma, item) => soma + item.qtd, 0);

  const addToCart = (produto, tamanho = null) => {
    const key = `${produto.id}|${tamanho || ""}`;
    setCart((prev) => {
      if (prev.some((item) => item.key === key)) {
        return prev.map((item) =>
          item.key === key ? { ...item, qtd: item.qtd + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          imagem: produto.imagem,
          tamanho,
          qtd: 1,
        },
      ];
    });
  };

  const changeQty = (key, delta) => {
    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.key !== key) return [item];
        const qtd = item.qtd + delta;
        return qtd <= 0 ? [] : [{ ...item, qtd }];
      })
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleProductAvailability = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, disponivel: !item.disponivel } : item
      )
    );
  };

  const updateStoreConfig = (newConfig) => {
    setStoreConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const resetStoreConfig = () => {
    setStoreConfig(defaultConfig);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        storeConfig,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductAvailability,
        updateStoreConfig,
        resetStoreConfig,

    categories: 
    sortedCategories,
    addCategory,
    updateCategory,
    removeCategory,
    moveCategory,
        cart,
        cartCount,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore deve ser usado dentro de um StoreProvider");
  }
  return context;
}