export { }

interface LivroBiblioteca {
    titulo: string;
    autor: string;
    genero: string;
    disponivel: boolean;
}

class BibliotecaGestao {
    acervo: LivroBiblioteca[];

    constructor(livrosIniciais: LivroBiblioteca[] = []) {
        this.acervo = livrosIniciais;
    }

    filtrarPorGenero(genero: string): LivroBiblioteca[] {
        return this.acervo.filter(livro => livro.genero === genero);
    }

    buscarPorAutor(autor: string): LivroBiblioteca[] {
        return this.acervo.filter(livro => livro.autor === autor);
    }

    obterLivrosDisponiveisOrdenados(): LivroBiblioteca[] {
        const disponiveis = this.acervo.filter(livro => livro.disponivel);

        const ordenados = disponiveis.sort((a, b) => {
            return a.titulo.localeCompare(b.titulo);
        });

        return ordenados;
    }
}

const catalogo: LivroBiblioteca[] = [
    { titulo: "Duna", autor: "Frank Herbert", genero: "Ficção Científica", disponivel: true },
    { titulo: "1984", autor: "George Orwell", genero: "Distopia", disponivel: true },
    { titulo: "A Revolução dos Bichos", autor: "George Orwell", genero: "Distopia", disponivel: false },
    { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", genero: "Fantasia", disponivel: true },
    { titulo: "Fundação", autor: "Isaac Asimov", genero: "Ficção Científica", disponivel: true }
];

const minhaBiblioteca = new BibliotecaGestao(catalogo);

console.log("--- Filtro por Gênero (Ficção Científica) ---");
const fc = minhaBiblioteca.filtrarPorGenero("Ficção Científica");
console.log(fc);

console.log("--- Busca por Autor (George Orwell) ---");
const livrosOrwell = minhaBiblioteca.buscarPorAutor("George Orwell");
console.log(livrosOrwell);

console.log("--- Livros Disponíveis (Ordenados por Título) ---");
const disponiveisOrdenados = minhaBiblioteca.obterLivrosDisponiveisOrdenados();
console.log(disponiveisOrdenados);