interface Livro {
    titulo: string;
    autor: string;
    disponivel: boolean;
}

class Biblioteca {
    livros: Livro[];

    constructor(livrosIniciais: Livro[] = []) {
        this.livros = livrosIniciais;
    }

    buscarLivrosDisponiveis(): Livro[] {
        return this.livros.filter(livro => livro.disponivel === true);
    }
}

const acervo: Livro[] = [
    { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", disponivel: true },
    { titulo: "Duna", autor: "Frank Herbert", disponivel: false },
    { titulo: "1984", autor: "George Orwell", disponivel: true },
    { titulo: "O Guia do Mochileiro das Galáxias", autor: "Douglas Adams", disponivel: false }
];

const minhaBiblioteca = new Biblioteca(acervo);

const livrosDisponiveis = minhaBiblioteca.buscarLivrosDisponiveis();

console.log(livrosDisponiveis);
