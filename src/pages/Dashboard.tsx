import NavBar from '../components/NavBar';
import { listAlunos, listTurmas, getCriteriosByTurma } from '../api/mockApi';

export default function Dashboard() {
  const alunos = listAlunos();
  const turmas = listTurmas();
  const proximas = turmas.map(t => {
    const crits = getCriteriosByTurma(t.id);
    return { turma: t.nome, proxima: crits[0]?.nome || '—' };
  });

  return (
    <>
      <NavBar />
      <div className="container">
        <h1>Dashboard</h1>
        <div className="grid">
          <div className="tile"><div className="tile-title">Total de Alunos</div><div className="tile-number">{alunos.length}</div></div>
          <div className="tile"><div className="tile-title">Total de Turmas</div><div className="tile-number">{turmas.length}</div></div>
          <div className="tile">
            <div className="tile-title">Próximas avaliações</div>
            <ul>{proximas.map((p,i)=>(<li key={i}><b>{p.turma}:</b> {p.proxima}</li>))}</ul>
          </div>
        </div>
      </div>
    </>
  );
}
