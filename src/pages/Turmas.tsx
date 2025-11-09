import NavBar from '../components/NavBar';
import { useMemo, useState } from 'react';
import { listTurmas, createTurma, updateTurma, listAlunos } from '../api/mockApi';

export default function Turmas() {
  const [refresh, setRefresh] = useState(0);
  const [form, setForm] = useState({ nome:'', capacidade: 30 });
  const [edit, setEdit] = useState<any>(null);

  const turmas = useMemo(() => listTurmas(), [refresh]);
  const alunos = useMemo(() => listAlunos(), [refresh]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nome || !form.capacidade) return alert('Preencha o nome e a capacidade');
    if (edit) { updateTurma(edit.id, { nome: form.nome, capacidade: Number(form.capacidade) }); setEdit(null); }
    else { createTurma({ nome: form.nome, capacidade: Number(form.capacidade) }); }
    setForm({ nome:'', capacidade:30 }); setRefresh(x=>x+1);
  }

  function startEdit(t: any) { setEdit(t); setForm({ nome: t.nome, capacidade: t.capacidade }); }

  return (
    <>
      <NavBar />
      <div className="container">
        <h1>Turmas</h1>
        <table className="table">
          <thead><tr><th>Turma</th><th>Capacidade</th><th>Alunos</th><th>Ações</th></tr></thead>
          <tbody>
            {turmas.map(t => {
              const count = alunos.filter(a => a.turmaId === t.id).length;
              return (
                <tr key={t.id}>
                  <td>{t.nome}</td><td>{t.capacidade}</td><td>{count}</td>
                  <td><button onClick={()=>startEdit(t)}>Editar</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h2 style={{marginTop:24}}>{edit ? 'Editar turma' : 'Nova turma'}</h2>
        <form onSubmit={submit} className="form row">
          <input placeholder="Nome da turma" value={form.nome} onChange={e=>setForm({...form, nome:e.target.value})}/>
          <input placeholder="Capacidade máxima" type="number" min={1} value={form.capacidade} onChange={e=>setForm({...form, capacidade:Number(e.target.value)})}/>
          <button type="submit">{edit ? 'Salvar' : 'Adicionar'}</button>
          {edit && <button type="button" onClick={()=>{setEdit(null); setForm({nome:'',capacidade:30});}}>Cancelar</button>}
        </form>

        <p className="muted" style={{marginTop:12}}>
          A associação aluno→turma é feita na tela de Alunos (campo “Turma”).
        </p>
      </div>
    </>
  );
}
