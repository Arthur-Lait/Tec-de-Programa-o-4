interface ProdutoLoja {
    codigo: number;
    nome: string;
}

class Loja {
    produtos: ProdutoLoja[];

    constructor(produtosIniciais: ProdutoLoja[] = []) {
        this.produtos = produtosIniciais;
    }

    buscarProdutoPorCodigo(codigo: number): ProdutoLoja | undefined {
        return this.produtos.find(produto => produto.codigo === codigo);
    }
}

const estoqueInicial: ProdutoLoja[] = [
    { codigo: 101, nome: "Notebook" },
    { codigo: 102, nome: "Mouse sem Fio" },
    { codigo: 103, nome: "Monitor 24 polegadas" }
];

const minhaLoja = new Loja(estoqueInicial);

const produtoEncontrado = minhaLoja.buscarProdutoPorCodigo(102);
console.log(produtoEncontrado);

const produtoInexistente = minhaLoja.buscarProdutoPorCodigo(999);
console.log(produtoInexistente);

