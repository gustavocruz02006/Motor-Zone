# Catálogo da loja

Cada categoria tem seu próprio arquivo com os produtos. O `index.js` junta tudo
e gera o catálogo inicial da loja.

## Estrutura

```
src/data/catalog/
├── index.js          # junta as categorias (não precisa mexer no dia a dia)
├── capacetes.js      # categoria "Capacetes" e seus produtos
├── luvas.js
├── ...
```

## Fotos dos produtos

As fotos ficam em `public/produtos/`, com o **código do produto** como nome e
extensão `.jpeg`:

```
public/produtos/capacetes01.jpeg
public/produtos/luva03.jpeg
```

Se a foto não existir, o site mostra a inicial do produto no lugar.

## Adicionar um produto

1. Abra o arquivo da categoria (ex.: `luvas.js`).
2. Copie um bloco existente e ajuste:
   - `id`: número único, que ainda não exista no catálogo;
   - `codigo`: nome da foto, sem extensão (ex.: `luva06`);
   - `nome`, `descricao` e `preco` (preço no formato `1.299,90`).
3. Envie a foto para `public/produtos/` com o mesmo código.

## Adicionar uma categoria

1. Crie um arquivo novo (ex.: `protecoes.js`) seguindo o modelo dos outros.
2. Importe e inclua no array `CATEGORIAS` do `index.js`.

## Tamanhos

Produtos com tamanhos (capacete, luva, bota, jaqueta) podem receber o campo
`tamanhos: ["P", "M", "G"]`. Com esse campo, o cliente escolhe o tamanho antes de
adicionar o produto à sacola.
