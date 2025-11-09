type Aluno = { id: string; nome: string; email: string; turmaId: string; status: 'Ativo'|'Inativo' };
type Turma = { id: string; nome: string; capacidade: number };
type Criterio = { id: string; nome: string; peso: number };

const LS = { alunos:'db_alunos', turmas:'db_turmas', criterios:'db_criterios' };

function read<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) as T : fallback;
}
function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// seeds
(function seed(){
  if (!localStorage.getItem(LS.turmas)) {
    write<Turma[]>(LS.turmas, [
      { id: 't1', nome: '1º Ano A', capacidade: 35 },
      { id: 't2', nome: '1º Ano B', capacidade: 35 },
    ]);
  }
  if (!localStorage.getItem(LS.alunos)) {
    write<Aluno[]>(LS.alunos, [
      { id: 'a1', nome: 'Ana Lima', email: 'ana@escola.com', turmaId: 't1', status: 'Ativo' },
      { id: 'a2', nome: 'Bruno Souza', email: 'bruno@escola.com', turmaId: 't2', status: 'Inativo' },
    ]);
  }
  if (!localStorage.getItem(LS.criterios)) {
    write<{turmaId:string; itens:Criterio[]}[]>(LS.criterios, [
      { turmaId: 't1', itens: [
        { id: 'c1', nome: 'Prova 1', peso: 40 },
        { id: 'c2', nome: 'Trabalho', peso: 30 },
        { id: 'c3', nome: 'Participação', peso: 30 },
      ]},
      { turmaId: 't2', itens: [
        { id: 'c4', nome: 'Prova Única', peso: 60 },
        { id: 'c5', nome: 'Projeto', peso: 40 },
      ]},
    ]);
  }
})();

// Alunos
export function listAlunos(params?: { q?: string; turmaId?: string; status?: string }): Aluno[] {
  const { q='', turmaId='', status='' } = params || {};
  let data = read<Aluno[]>(LS.alunos, []);
  if (q) {
    const s = q.toLowerCase();
    data = data.filter(a => a.nome.toLowerCase().includes(s) || a.email.toLowerCase().includes(s));
  }
  if (turmaId) data = data.filter(a => a.turmaId === turmaId);
  if (status) data = data.filter(a => a.status === status);
  return data;
}
export function createAluno(aluno: Omit<Aluno,'id'>): Aluno {
  const list = read<Aluno[]>(LS.alunos, []);
  const novo = { id: 'a'+Date.now(), ...aluno };
  list.push(novo); write(LS.alunos, list); return novo;
}
export function updateAluno(id: string, patch: Partial<Aluno>): Aluno | null {
  const list = read<Aluno[]>(LS.alunos, []);
  const i = list.findIndex(a => a.id === id);
  if (i>=0) { list[i] = { ...list[i], ...patch }; write(LS.alunos, list); return list[i]; }
  return null;
}
export function removeAluno(id: string) {
  let list = read<Aluno[]>(LS.alunos, []); list = list.filter(a => a.id!==id); write(LS.alunos, list);
}

// Turmas
export function listTurmas(): Turma[] { return read<Turma[]>(LS.turmas, []); }
export function createTurma(turma: Omit<Turma,'id'>): Turma {
  const list = read<Turma[]>(LS.turmas, []); const nova = { id:'t'+Date.now(), ...turma };
  list.push(nova); write(LS.turmas, list); return nova;
}
export function updateTurma(id: string, patch: Partial<Turma>): Turma | null {
  const list = read<Turma[]>(LS.turmas, []); const i = list.findIndex(t=>t.id===id);
  if (i>=0) { list[i] = { ...list[i], ...patch }; write(LS.turmas, list); return list[i]; }
  return null;
}

// Critérios
export function getCriteriosByTurma(turmaId: string): Criterio[] {
  const all = read<{turmaId:string; itens:Criterio[]}[]>(LS.criterios, []);
  return all.find(c => c.turmaId === turmaId)?.itens || [];
}
export function setCriteriosForTurma(turmaId: string, itens: Criterio[]) {
  const all = read<{turmaId:string; itens:Criterio[]}[]>(LS.criterios, []);
  const i = all.findIndex(c => c.turmaId === turmaId);
  if (i>=0) all[i].itens = itens; else all.push({ turmaId, itens });
  write(LS.criterios, all);
}
