import NavBar from '../components/NavBar';
import { useEffect, useMemo, useState } from 'react';
import { listTurmas, getCriteriosByTurma, setCriteriosForTurma } from '../api/mockApi';

type Item = { id: string; nome: string; peso: number };

export default function Avaliacoes() {
  const turmas = listTurmas();
  const [turmaId, setTurmaId] = useState(turmas[0]?.id || '');
  const [itens, setItens] = useState<Item[]>([]);
  const [alerta, setAlerta] = useState('');

  const total = useMemo(() => itens.reduce((acc, i) => acc + Number(i.peso||0), 0), [itens]);

  useEffect(() => {
    if (!turmaId) return;
    const list = getCriteriosByTurma(turmaId) as Item[];
    setItens(list);
  }, [turmaId]);

  function addItem() {
    setItens([...itens, { id: 'c'+Date.now(), nome:'Novo critério', peso: 0 }]);
  }
  function upd(id: string, patch: Partial<Item>) {
    setItens(itens.map(i => i.id===id ? {...i, ...patch} : i));
  }
  function del(id: string) { setItens(itens.filter(i => i.id !== id)); }
  function salvar() {
    if (total !== 100) { setAlerta('A soma dos pesos deve ser 100%.'); return; }
    setCriteriosForTurma(turmaId, itens as any);
    setAlerta('Critérios salvos com sucesso!'); setTimeout(()=>setAlerta(''), 1500);
  }

  return (
    <>
      <NavBar />
      <div className="container">
        <h1>Configuração de Avaliações</h1>

        <div className="row">
          <select value={turmaId} onChange={e=>setTurmaId(e.target.value)}>
            {turmas.map(t => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
          <button onClick={addItem}>Adicionar critério</button>
          <div className={total===100?'badge ok':'badge warn'}>Total: {total}%</div>
        </div>

        {alerta && <div className={alerta.includes('sucesso')?'success':'error'}>{alerta}</div>}

        <table className="table">
          <thead><tr><th>Nome</th><th>Peso (%)</th><th>Ações</th></tr></thead>
          <tbody>
            {itens.length===0 ? (
              <tr><td colSpan={3} className="muted">Sem critérios. Adicione um acima.</td></tr>
            ) : itens.map(i => (
              <tr key={i.id}>
                <td><input value={i.nome} onChange={e=>upd(i.id, { nome: e.target.value })}/></td>
                <td style={{width:120}}>
                  <input type="number" min={0} max={100} value={i.peso} onChange={e=>upd(i.id, { peso: Number(e.target.value) })}/>
                </td>
                <td><button className="danger" onClick={()=>del(i.id)}>Remover</button></td>
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={salvar} style={{marginTop:12}}>Salvar critérios</button>

        {total!==100 && <p className="muted" style={{marginTop:8}}>Dica: ajuste os pesos até fechar 100%.</p>}
      </div>
    </>
  );
}
