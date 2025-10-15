class Veiculo {
  public mover(): void {
    console.log("O veículo está se movendo");
  }
}

class Carro extends Veiculo {
  public override mover(): void {
    console.log("O carro está dirigindo");
  }
}

class Bicicleta extends Veiculo {
  public override mover(): void {
    console.log("A bicicleta está pedalando");
  }
}

const meuCarro = new Carro();
const minhaBicicleta = new Bicicleta();

console.log("--- Chamando o método mover() para cada objeto ---");

meuCarro.mover();
minhaBicicleta.mover();