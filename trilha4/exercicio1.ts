interface Produto {
    id: number;
    nome: string;
    preco: number;
}

class ItemLoja implements Produto {
    id: number;
    nome: string;
    preco: number;

    constructor(id: number, nome: string, preco: number) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
    }
}

const produto1 = new ItemLoja(1, "Notebook Gamer", 7500.00);
const produto2 = new ItemLoja(2, "Mouse Óptico", 150.50);

console.log(produto1.nome);
console.log(produto2.preco);

const meuProduto: Produto = produto1;
console.log(meuProduto.id);

class ItemLojaAlternativa implements Produto {
    constructor(
        public id: number,
        public nome: string,
        public preco: number
    ) {
        // é pra fica vazio
    }
}

const produto3 = new ItemLojaAlternativa(3, "Teclado Mecânico", 450.00);
console.log(produto3.nome);