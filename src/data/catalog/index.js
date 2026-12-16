/**
 * Catálogo inicial da loja.
 *
 * Cada categoria tem seu arquivo em src/data/catalog/ com os produtos.
 * Para cada produto, a foto deve estar em public/produtos/ com o mesmo
 * código do produto e extensão .jpeg (ex.: public/produtos/luva01.jpeg).
 * Veja README.md nesta pasta para o passo a passo.
 */
import capacetes from "./capacetes";
import luvas from "./luvas";
import jaquetas from "./jaquetas";
import oculos from "./oculos";
import chaveiros from "./chaveiros";
import viseiras from "./viseiras";
import botas from "./botas";
import travas_e_cadeados from "./travas-e-cadeados";
import iluminacao from "./iluminacao";
import bau_e_bagagem from "./bau-e-bagagem";
import capas_de_chuva from "./capas-de-chuva";
import ferramentas from "./ferramentas";

export const PASTA_IMAGENS = "/produtos";

const CATEGORIAS = [
  capacetes,
  luvas,
  jaquetas,
  oculos,
  chaveiros,
  viseiras,
  botas,
  travas_e_cadeados,
  iluminacao,
  bau_e_bagagem,
  capas_de_chuva,
  ferramentas,
];

export const categoriasIniciais = CATEGORIAS.map((cat, i) => ({
  id: `cat_${i + 1}`,
  nome: cat.nome,
  ordem: i,
}));

export const produtosIniciais = CATEGORIAS.flatMap((cat) =>
  cat.produtos.map((produto) => ({
    ...produto,
    categoria: cat.nome,
    imagem: `${PASTA_IMAGENS}/${produto.codigo}.jpeg`,
    disponivel: true,
  }))
);
