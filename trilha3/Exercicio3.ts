abstract class Pagamento {
  abstract processar(): boolean;
}

class PagamentoCartao extends Pagamento {
  constructor(
    private readonly numeroCartao: string,
    private readonly valor: number
  ) {
    super();
  }

  public override processar(): boolean {
    console.log(`Iniciando processamento para cartão de crédito...`);

    if (this.numeroCartao.length !== 16 || !/^\d+$/.test(this.numeroCartao)) {
      console.error(`ERRO: Cartão '${this.numeroCartao}' é inválido.`);
      return false;
    }

    const valorFormatado = this.valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
    const ultimosDigitos = this.numeroCartao.slice(-4);

    console.log(
      `Validando cartão final ${ultimosDigitos}... Pagamento de ${valorFormatado} aprovado.`
    );
    return true;
  }
}

class PagamentoBoleto extends Pagamento {
  constructor(private readonly valor: number) {
    super();
  }

  public override processar(): boolean {
    console.log(`Iniciando processamento para boleto bancário...`);

    let codigoDeBarras = '';
    for (let i = 0; i < 48; i++) {
      codigoDeBarras += Math.floor(Math.random() * 10);
    }

    const valorFormatado = this.valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

    console.log(`Boleto no valor de ${valorFormatado} gerado com sucesso.`);
    console.log(`Código de barras: ${codigoDeBarras}`);
    return true;
  }
}

function realizarPagamentos(pagamentos: Pagamento[]): void {
  console.log('############################################');
  console.log('##### INICIANDO PROCESSAMENTO DE LOTES #####');
  console.log('############################################\n');

  pagamentos.forEach((pagamento, index) => {
    console.log(`--- Processando Pagamento #${index + 1} ---`);
    const sucesso = pagamento.processar();
    console.log(`Status do processamento: ${sucesso ? 'Sucesso' : 'Falha'}`);
    console.log('-------------------------------------\n');
  });
}

const listaDePagamentos: Pagamento[] = [
  new PagamentoCartao('1111222233334444', 150.75),
  new PagamentoBoleto(345.0),
  new PagamentoCartao('12345', 99.99),
  new PagamentoBoleto(1250.0),
];

realizarPagamentos(listaDePagamentos);