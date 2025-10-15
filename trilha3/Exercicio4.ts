abstract class Animal {
  protected energia: number;
  abstract readonly nome: string;

  constructor(energiaInicial: number = 50) {
    this.energia = energiaInicial;
  }

  public comer(quantidade: number): void {
    this.energia += quantidade;
    console.log(`(Ação base: ${this.nome} recuperou ${quantidade} de energia.)`);
  }

  public statusEnergia(): void {
    console.log(`> Energia atual do ${this.nome}: ${this.energia}`);
  }
}

class Leao extends Animal {
  readonly nome: string = 'Leão';

  constructor() {
    super(100); 
  }

  public override comer(quantidade: number): void {
    const custoCaca = 30;
    console.log(`${this.nome} está caçando sua presa...`);
    
    if (this.energia >= custoCaca) {
      this.energia -= custoCaca;
      console.log(`${this.nome} gastou ${custoCaca} de energia para caçar.`);
      super.comer(quantidade); 
    } else {
      console.log(`${this.nome} não tem energia suficiente para caçar.`);
    }
  }
}

class Passaro extends Animal {
  readonly nome: string = 'Pássaro';

  constructor() {
    super(30); 
  }
  
  public override comer(quantidade: number): void {
    console.log(`${this.nome} está ciscando e comendo sementes...`);
    super.comer(quantidade);
  }
}

function interagirComAnimais(animais: Animal[]): void {
  console.log('####################################');
  console.log('##### INTERAGINDO COM ANIMAIS #####');
  console.log('####################################\n');

  animais.forEach(animal => {
    console.log(`--- Interagindo com o ${animal.nome} ---`);
    animal.statusEnergia();
    
    const energiaDaRefeicao = 50;
    animal.comer(energiaDaRefeicao); 
    
    animal.statusEnergia();
    console.log('-------------------------------------\n');
  });
}

const meusAnimais: Animal[] = [
  new Leao(),
  new Passaro(),
];

interagirComAnimais(meusAnimais);