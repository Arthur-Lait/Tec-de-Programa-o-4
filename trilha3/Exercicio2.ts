abstract class FiguraGeometrica {
  abstract readonly nome: string;
  abstract calcularArea(): number;
}

class Circulo extends FiguraGeometrica {
  readonly nome: string = 'Círculo';

  constructor(private readonly raio: number) {
    super();
  }

  public override calcularArea(): number {
    return Math.PI * Math.pow(this.raio, 2);
  }
}

class Quadrado extends FiguraGeometrica {
  readonly nome: string = 'Quadrado';

  constructor(private readonly lado: number) {
    super();
  }

  public override calcularArea(): number {
    return this.lado * this.lado;
  }
}

class Triangulo extends FiguraGeometrica {
  readonly nome: string = 'Triângulo';

  constructor(
    private readonly base: number,
    private readonly altura: number
  ) {
    super();
  }

  public override calcularArea(): number {
    return (this.base * this.altura) / 2;
  }
}

function imprimirAreas(figuras: FiguraGeometrica[]): void {
  console.log("--- Calculando a área de cada figura ---");
  figuras.forEach(figura => {
    const area = figura.calcularArea();
    console.log(`A área do ${figura.nome} é: ${area.toFixed(2)}`);
  });
}

const minhasFiguras: FiguraGeometrica[] = [
  new Circulo(10),
  new Quadrado(5),
  new Triangulo(6, 8),
];

imprimirAreas(minhasFiguras);