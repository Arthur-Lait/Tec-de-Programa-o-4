
interface Task {
  type: 'project' | 'daily';
  title: string;
}

abstract class TaskManager {
  protected tasks: Task[] = [];

  abstract addTask(task: string): void;

  listTasks(): string[] {
    return this.tasks.map(t => t.title);
  }

  protected hasTask(task: string): boolean {
    return this.tasks.some(t => t.title === task);
  }
}

class Project extends TaskManager {
  addTask(task: string): void {
    if (!this.hasTask(task)) {
      this.tasks.push({
        type: 'project',
        title: task
      });
    } else {
      console.log(`Tarefa "${task}" já existe no projeto.`);
    }
  }
}

class DailyTasks extends TaskManager {
  addTask(task: string): void {
    if (!this.hasTask(task)) {
      this.tasks.push({
        type: 'daily',
        title: task
      });
    } else {
      console.log(`Tarefa diária "${task}" já existe.`);
    }
  }
}

abstract class Inventory {
  protected inventory: Record<string, number> = {};

  abstract addItem(item: string, quantity: number): void;
  abstract removeItem(item: string): void;

  getInventory(): Record<string, number> {
    return { ...this.inventory };
  }
}

class WarehouseInventory extends Inventory {
  addItem(item: string, quantity: number): void {
    if (quantity <= 0) {
      console.log('Quantidade deve ser maior que 0.');
      return;
    }

    if (this.inventory[item]) {
      this.inventory[item] += quantity;
    } else {
      this.inventory[item] = quantity;
    }
  }

  removeItem(item: string): void {
    if (this.inventory[item]) {
      delete this.inventory[item];
    } else {
      console.log(`Item "${item}" não encontrado no inventário.`);
    }
  }
}

class StoreInventory extends Inventory {
  private readonly MAX_QUANTITY = 10;

  addItem(item: string, quantity: number): void {
    if (quantity <= 0) {
      console.log('Quantidade deve ser maior que 0.');
      return;
    }

    const currentQuantity = this.inventory[item] || 0;
    const newQuantity = currentQuantity + quantity;

    if (newQuantity > this.MAX_QUANTITY) {
      console.log(`Limite de ${this.MAX_QUANTITY} unidades ultrapassado para "${item}". Quantidade máxima: ${this.MAX_QUANTITY}`);
      this.inventory[item] = this.MAX_QUANTITY;
    } else {
      this.inventory[item] = newQuantity;
    }
  }

  removeItem(item: string): void {
    if (this.inventory[item]) {
      delete this.inventory[item];
    } else {
      console.log(`Item "${item}" não encontrado no inventário.`);
    }
  }
}

abstract class FavoriteManager {
  protected favorites: string[] = [];

  abstract addFavorite(item: string): void;

  getFavorites(): string[] {
    return [...this.favorites];
  }
}

class MoviesFavoriteManager extends FavoriteManager {
  addFavorite(item: string): void {
    if (!this.favorites.includes(item)) {
      this.favorites.push(item);
    } else {
      console.log(`Filme "${item}" já está na lista de favoritos.`);
    }
  }

  getFavorites(): string[] {
    return this.favorites.sort((a, b) => a.localeCompare(b));
  }
}

class BooksFavoriteManager extends FavoriteManager {
  addFavorite(item: string): void {
    if (!this.favorites.includes(item)) {
      this.favorites.unshift(item);
    } else {
      console.log(`Livro "${item}" já está na lista de favoritos.`);
    }
  }
}

abstract class VoteSystem {
  protected votes: Record<string, number> = {};

  abstract voteFor(candidate: string): void;
  abstract getResults(): object;
}

class Election extends VoteSystem {
  voteFor(candidate: string): void {
    if (this.votes[candidate]) {
      this.votes[candidate]++;
    } else {
      this.votes[candidate] = 1;
    }
  }

  getResults(): object {
    return { ...this.votes };
  }
}

class Poll extends VoteSystem {
  voteFor(candidate: string): void {
    if (this.votes[candidate]) {
      this.votes[candidate]++;
    } else {
      this.votes[candidate] = 1;
    }
  }

  getResults(): object {
    const sortedCandidates = Object.entries(this.votes)
      .sort((a, b) => b[1] - a[1])
      .map(([candidate, votes]) => ({ candidate, votes }));

    return sortedCandidates;
  }
}

console.log('========== SISTEMA DE TAREFAS E PROJETOS ==========');

const project = new Project();
project.addTask('Implementar autenticação');
project.addTask('Criar interface de usuário');
project.addTask('Implementar autenticação');
console.log('Tarefas do Projeto:', project.listTasks());

const dailyTasks = new DailyTasks();
dailyTasks.addTask('Beber água');
dailyTasks.addTask('Fazer exercício');
dailyTasks.addTask('Beber água'); 
console.log('Tarefas Diárias:', dailyTasks.listTasks());

console.log('\n========== INVENTÁRIO DE ITENS ==========');

const warehouse = new WarehouseInventory();
warehouse.addItem('Laptop', 50);
warehouse.addItem('Mouse', 200);
warehouse.addItem('Laptop', 30);
console.log('Inventário do Armazém:', warehouse.getInventory());

const store = new StoreInventory();
store.addItem('Maçã', 5);
store.addItem('Maçã', 8); 
store.addItem('Banana', 10);
console.log('Inventário da Loja:', store.getInventory());

console.log('\n========== GERENCIADOR DE FAVORITOS ==========');

const movieManager = new MoviesFavoriteManager();
movieManager.addFavorite('O Senhor dos Anéis');
movieManager.addFavorite('Matrix');
movieManager.addFavorite('Interestelar');
movieManager.addFavorite('Matrix'); 
console.log('Filmes Favoritos (alfabético):', movieManager.getFavorites());

const bookManager = new BooksFavoriteManager();
bookManager.addFavorite('1984');
bookManager.addFavorite('Dom Casmurro');
bookManager.addFavorite('Grande Sertão Veredas');
console.log('Livros Favoritos (ordem de inserção reversa):', bookManager.getFavorites());

console.log('\n========== SISTEMA DE VOTAÇÃO ==========');

const election = new Election();
election.voteFor('Candidato A');
election.voteFor('Candidato B');
election.voteFor('Candidato A');
election.voteFor('Candidato C');
election.voteFor('Candidato A');
console.log('Resultados da Eleição:', election.getResults());

const poll = new Poll();
poll.voteFor('Opção 1');
poll.voteFor('Opção 2');
poll.voteFor('Opção 1');
poll.voteFor('Opção 3');
poll.voteFor('Opção 1');
poll.voteFor('Opção 2');
console.log('Resultados da Votação (ordenados):', poll.getResults());
