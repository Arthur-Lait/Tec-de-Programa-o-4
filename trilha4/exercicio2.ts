interface Documento {
    titulo: string;
    conteudo: string;
}

class Texto implements Documento {
    titulo: string;
    conteudo: string;

    constructor(titulo: string, conteudo: string) {
        this.titulo = titulo;
        this.conteudo = conteudo;
    }

    exibir(): string {
        return `Título: ${this.titulo}, Conteúdo: ${this.conteudo}`;
    }
}

const meuDocumento = new Texto("Minha Primeira Nota", "Este é o conteúdo da minha nota.");
const contrato = new Texto("Termos de Serviço", "Cláusula 1: ...");

console.log(meuDocumento.exibir());
console.log(contrato.exibir());