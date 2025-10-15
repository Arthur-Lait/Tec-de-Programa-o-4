abstract class Funcionario {
  protected readonly nome: string;
  protected readonly salario: number;

  constructor(nome: string, salario: number) {
    this.nome = nome;
    this.salario = salario;
  }

  public getNome(): string {
    return this.nome;
  }
  
  public getSalario(): number {
    return this.salario;
  }

  public abstract getCargo(): string;
  public abstract calcularBonus(): number;
}

class Gerente extends Funcionario {
  public override getCargo(): string {
    return "Gerente";
  }

  public override calcularBonus(): number {
    return this.salario * 0.10;
  }
}

class Operario extends Funcionario {
  public override getCargo(): string {
    return "Operário";
  }
  
  public override calcularBonus(): number {
    return this.salario * 0.05;
  }
}

function formatarMoeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function calcularSalarioComBonus(funcionarios: Funcionario[]): void {
  console.log('############################################');
  console.log('#####    FOLHA DE PAGAMENTO DETALHADA    #####');
  console.log('############################################\n');
  
  funcionarios.forEach(funcionario => {
    const salarioBase = funcionario.getSalario();
    const bonus = funcionario.calcularBonus();
    const salarioFinal = salarioBase + bonus;

    console.log(`Funcionário: ${funcionario.getNome()}`);
    console.log(`Cargo: ${funcionario.getCargo()}`);
    console.log(`Salário Base: ${formatarMoeda(salarioBase)}`);
    console.log(`Bônus: ${formatarMoeda(bonus)}`);
    console.log(`Salário Final: ${formatarMoeda(salarioFinal)}`);
    console.log('--------------------------------------------');
  });
}

const listaDeFuncionarios: Funcionario[] = [
  new Gerente("Ana Silva", 7500.00),
  new Operario("Carlos Souza", 2800.00),
  new Operario("Mariana Costa", 3100.00),
  new Gerente("Ricardo Mendes", 9200.00),
];

calcularSalarioComBonus(listaDeFuncionarios);