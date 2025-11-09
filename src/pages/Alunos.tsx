import NavBar from '../components/NavBar';
import { useEffect, useMemo, useState } from 'react';
import { listAlunos, createAluno, updateAluno, removeAluno, listTurmas } from '../api/mockApi';

export default function Alunos() {
  const turmas = listTurmas();
  const [q, setQ] = useState('');
  const [turmaId, setTurmaId] = useState('');
  const [status, setStatus] = useState('');
  const [edit, setEdit] = useState<any>(null);
  const [form, setForm] = useState({ nome:'', email:'', turmaId:'', status:'Ativo' });
  const [refresh, setRefresh] = useState(0);

  const alunos = useMemo(() => listAlunos({ q, turmaId, status }), [q, turmaId, status, refresh]);

  useEffect(() => {
    if (edit) setForm({ nome: edit.nome, email: edit.email, turmaId: edit.turmaId, status: edit.status });
    else setForm({ nome:'', email:'', turmaId:'', status:'Ativo' });
  }, [edit]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nome || !form.email) return alert('Preencha nome e e-mail');
    if (edit) { updateAluno(edit.id, form); setEdit(null); }
    else { createAluno(form as any); }
    setRefresh(x=>x+1);
  }

  function del(id: string) {
    if (confirm('Remover aluno?')) { removeAluno(id); setRefresh(x=>x+1); }
  }

  return (
    <>
      <NavBar />
      <div className="container">
        <h1>Alunos</h1>

        <div className="filters">
          <input placeholder="Buscar por nome ou e-mail" value={q} onChange={e=>setQ(e.target.value)} />
          <select value={turmaId} onChange={e=>setTurmaId(e.target.value)}>
            <option value="">Todas as turmas</option>
            {turmas.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">Todos os status</option>
            <option>Ativo</option><option>Inativo</option>
          </select>
        </div>

        <table className="table">
          <thead><tr><th>Nome</th><th>E-mail</th><th>Turma</th><th>Status</th><th>Ações</th></tr></thead>
          <tbody>
            {alunos.length === 0 ? (
              <tr><td colSpan={5} className="muted">Nenhum aluno encontrado.</td></tr>
            ) : alunos.map(a => {
              const turma = turmas.find(t => t.id === a.turmaId)?.nome || '—';
              return (
                <tr key={a.id}>
                  <td>{a.nome}</td><td>{a.email}</td><td>{turma}</td><td>{a.status}</td>
                  <td>
                    <button onClick={()=>setEdit(a)}>Editar</button>
                    <button className="danger" onClick={()=>del(a.id)}>Remover</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h2 style={{marginTop:24}}>{edit ? 'Editar aluno' : 'Novo aluno'}</h2>
        <form onSubmit={submit} className="form row">
          <input placeholder="Nome" value={form.nome} onChange={e=>setForm({...form, nome:e.target.value})}/>
          <input placeholder="E-mail" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
          <select value={form.turmaId} onChange={e=>setForm({...form, turmaId:e.target.value})}>
            <option value="">Selecione a turma</option>
            {turmas.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
          <select value={form.status} onChange={e=>setForm({...form, status:e.target.value as any})}>
            <option>Ativo</option><option>Inativo</option>
          </select>
          <button type="submit">{edit ? 'Salvar' : 'Adicionar'}</button>
          {edit && <button type="button" onClick={()=>setEdit(null)}>Cancelar</button>}
        </form>
      </div>
    </>
  );
}
