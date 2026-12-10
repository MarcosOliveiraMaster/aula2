import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  ArrowRight, Check, CheckCheck, Copy, Crown, GraduationCap, Heart, House, KeyRound, Link2, Lightbulb,
  MessageCircle, Quote, ShieldAlert, Sparkles, ThumbsDown, ThumbsUp, TrendingUp, TriangleAlert, Users,
} from 'lucide-react';
import { aluno } from './data';
import {
  criterios, entidades, entrevistas, feedbacks, formatos, historias, indicadores, insights,
  mudancas, relacoes, requisitos, resumoSemanal as rs, rodadas, swot, tarefasTeste,
} from './projeto';
import type { StatusHabilidade } from './types';
import { Barra, Ficticio, Glass, Numero, Tag, item } from './ui';
import AnimatedContent from './rb/AnimatedContent';
import Magnet from './rb/Magnet';
import StarBorder from './rb/StarBorder';
import GradientText from './rb/GradientText';

/* ---------------- Painel: resumo semanal ---------------- */

const HAB: Record<StatusHabilidade, { txt: string; cls: string }> = {
  consolidada: { txt: 'Consolidada', cls: 'ok' },
  desenvolvendo: { txt: 'Em desenvolvimento', cls: 'info' },
  atencao: { txt: 'Precisa de atenção', cls: 'warn' },
};

const primeiroNome = aluno.nome.split(' ')[0];
const textoWhats =
  `Olá! Resumo da semana de ${primeiroNome} (${rs.semana}) 📚\n\n` +
  `✅ ${rs.aulasRealizadas} de ${rs.aulasPrevistas} aulas realizadas\n` +
  `⭐ Destaque: ${rs.destaques[0]}\n` +
  `⚠️ Atenção: ${rs.pontosDeAtencao[0]}\n` +
  `🏠 Em casa: ${rs.dicasEmCasa[0]}\n\n` +
  `Veja o relatório completo no Painel da Família.`;

function ChatWhats() {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true });
  const [fase, setFase] = useState<'nada' | 'digitando' | 'msg'>('nada');
  useEffect(() => {
    if (!visto) return;
    setFase('digitando');
    const t = setTimeout(() => setFase('msg'), 1600);
    return () => clearTimeout(t);
  }, [visto]);
  return (
    <div className="chat" ref={ref}>
      <AnimatePresence mode="wait">
        {fase === 'digitando' && (
          <motion.div key="d" className="digitando" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}>
            {[0, 1, 2].map((i) => (
              <motion.i key={i} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }} />
            ))}
          </motion.div>
        )}
        {fase === 'msg' && (
          <motion.div key="m" className="bolha" initial={{ opacity: 0, scale: 0.6, y: 30, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
            {textoWhats}
            <small>19:00 <CheckCheck size={14} color="#3b82f6" /></small>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ResumoView() {
  const [copiado, setCopiado] = useState(false);
  const [voto, setVoto] = useState<string | null>(null);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(textoWhats); setCopiado(true); setTimeout(() => setCopiado(false), 2000); }
    catch { setCopiado(false); }
  };
  return (
    <section className="grade-resumo">
      <Glass hover={false}>
        <div className="rel-topo">
          <div><h3>Relatório semanal · {rs.semana}</h3><p className="sub">Gerado automaticamente a partir dos relatórios de aula</p></div>
          <Tag cls="info">{rs.aulasRealizadas}/{rs.aulasPrevistas} aulas</Tag>
        </div>
        <div className="dupla">
          <div><h4><TrendingUp size={16} /> Destaques</h4>
            <ul className="marcadores ok">{rs.destaques.map((d, i) => (
              <motion.li key={d} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1 }}>{d}</motion.li>
            ))}</ul></div>
          <div><h4><TriangleAlert size={16} /> Pontos de atenção</h4>
            <ul className="marcadores warn">{rs.pontosDeAtencao.map((d, i) => (
              <motion.li key={d} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.1 }}>{d}</motion.li>
            ))}</ul></div>
        </div>
        <h4><GraduationCap size={16} /> Habilidades em foco</h4>
        <ul className="lista">
          {rs.habilidades.map((h, i) => (
            <motion.li key={h.habilidade} className="aula" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07 }} whileHover={{ x: 6 }}>
              <div className="oque"><b>{h.habilidade}</b><span>{h.disciplina}</span></div>
              <Tag cls={HAB[h.status].cls}>{HAB[h.status].txt}</Tag>
            </motion.li>
          ))}
        </ul>
        <h4><House size={16} /> Como ajudar em casa</h4>
        <ol className="dicas">{rs.dicasEmCasa.map((d, i) => (
          <motion.li key={d} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <span className="num">{i + 1}</span>{d}
          </motion.li>
        ))}</ol>
        <div className="util">
          <span>Este resumo foi útil?</span>
          {([['sim', 'Sim', ThumbsUp], ['mais', 'Mais ou menos', Heart], ['nao', 'Não', ThumbsDown]] as const).map(([id, txt, Icone]) => (
            <motion.button key={id} className={`btn-s ${voto === id ? 'sel' : ''}`} whileTap={{ scale: 0.85 }} whileHover={{ y: -2 }}
              onClick={() => setVoto(id)}><Icone size={14} /> {txt}</motion.button>
          ))}
          <AnimatePresence>{voto && <motion.span className="obrigado" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>Obrigado pelo retorno!</motion.span>}</AnimatePresence>
        </div>
      </Glass>
      <Glass className="fone" hover={false}>
        <h3><MessageCircle size={18} /> Prévia no WhatsApp</h3>
        <p className="sub">Mesmo conteúdo, em versão curta, enviado toda sexta às 19h</p>
        <ChatWhats />
        <Magnet padding={40} magnetStrength={4} wrapperClassName="mag-full">
          <button className="btn largura" onClick={copiar}>
            <AnimatePresence mode="wait">
              <motion.span key={String(copiado)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="btn-in">
                {copiado ? <><Check size={16} /> Texto copiado</> : <><Copy size={16} /> Copiar texto da mensagem</>}
              </motion.span>
            </AnimatePresence>
          </button>
        </Magnet>
      </Glass>
    </section>
  );
}

/* ---------------- Projeto: visão geral ---------------- */

const ETAPAS = [
  { id: 'inicio', nome: 'Problema', txt: 'Pais sem visibilidade da evolução entre as aulas.' },
  { id: 'imersao', nome: 'Imersão', txt: '9 entrevistas (6 famílias, 3 professores) e SWOT.' },
  { id: 'ideacao', nome: 'Ideação', txt: 'Mapa mental com 3 formatos e matriz de decisão.' },
  { id: 'prototipo', nome: 'Prototipação', txt: 'Painel + WhatsApp testados com 5 famílias.' },
  { id: 'si', nome: 'Ligação com SI', txt: 'Requisitos, modelo de dados e protótipo.' },
];

export function VisaoGeral({ ir }: { ir: (v: string) => void }) {
  return (
    <section className="col largo-col">
      <motion.div variants={item} className="destaque problema">
        <div className="destaque-brilho" />
        <small>Problema</small>
        <p className="grande">Os pais não têm visibilidade clara da evolução do filho entre as aulas.</p>
        <p>Pergunta de projeto: <b>como mostrar às famílias, sem sobrecarregar o professor, o que foi trabalhado e como o aluno está evoluindo?</b></p>
      </motion.div>
      <motion.ol className="trilha" variants={{ fim: { transition: { staggerChildren: 0.1 } } }}>
        {ETAPAS.map((e, i) => (
          <motion.li key={e.nome} variants={item}>
            <motion.button onClick={() => ir(e.id)} whileHover="h" whileTap={{ scale: 0.96 }} className="glass-solido">
              <motion.span className="num" variants={{ h: { rotate: 360, scale: 1.2 } }} transition={{ duration: 0.5 }}>{i + 1}</motion.span>
              <b>{e.nome}</b><span>{e.txt}</span>
              <motion.span className="seta" variants={{ h: { x: 6, opacity: 1 } }} initial={{ opacity: 0.4 }}><ArrowRight size={16} /></motion.span>
            </motion.button>
          </motion.li>
        ))}
      </motion.ol>
      <div className="grade-2">
        <Glass className="ods">
          <motion.div className="ods-selo" initial={{ rotateY: 90 }} whileInView={{ rotateY: 0 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.3 }} whileHover={{ rotate: -4, scale: 1.05 }}>
            <b>4</b><span>Educação de qualidade</span>
          </motion.div>
          <div>
            <h3>ODS 4 · Meta 4.1</h3>
            <p className="sub">“Até 2030, garantir que todas as meninas e meninos completem o ensino primário e secundário livre, equitativo e de qualidade, que conduza a resultados de aprendizagem relevantes e eficazes.”</p>
            <p>Como o projeto contribui: família informada acompanha a tarefa, percebe dificuldades cedo e reforça em casa, o que apoia <b>resultados de aprendizagem</b> mais consistentes.</p>
          </div>
        </Glass>
        <Glass>
          <h3>Indicadores de sucesso</h3>
          <p className="sub">Medidos no piloto de 4 semanas</p>
          {indicadores.map((ind, i) => (
            <div key={ind.nome} className="indicador">
              <div><span>{ind.nome}</span><small>meta {ind.meta}</small></div>
              <motion.b initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, type: 'spring', stiffness: 300 }}>{ind.atual}<Check size={14} /></motion.b>
            </div>
          ))}
          <Ficticio />
        </Glass>
      </div>
    </section>
  );
}

/* ---------------- Imersão ---------------- */

const SWOT_Q = [
  ['forcas', 'Forças', 'Interno · positivo', Sparkles], ['fraquezas', 'Fraquezas', 'Interno · negativo', TriangleAlert],
  ['oportunidades', 'Oportunidades', 'Externo · positivo', TrendingUp], ['ameacas', 'Ameaças', 'Externo · negativo', ShieldAlert],
] as const;

export function Imersao() {
  const [filtro, setFiltro] = useState<'todos' | 'familia' | 'professor'>('todos');
  const lista = entrevistas.filter((e) => filtro === 'todos' || e.perfil === filtro);
  return (
    <section className="col largo-col">
      <div className="grade-3">
        <Glass className="kpi"><small>Entrevistas</small><b><Numero to={9} /></b><span>6 famílias · 3 professores</span></Glass>
        <Glass className="kpi"><small>Dores mapeadas</small><b><Numero to={14} /></b><span>agrupadas em 5 temas</span></Glass>
        <Glass className="kpi"><small>Preferem WhatsApp</small><b><Numero to={56} suffix="%" /></b><span>5 de 9 entrevistados</span></Glass>
      </div>
      <Glass hover={false}>
        <h3>O que ouvimos</h3>
        <p className="sub">Temas mais citados nas 9 entrevistas (mapa de afinidade)</p>
        {insights.map((ins, i) => (
          <div key={ins.tema} className="barra-l">
            <span>{ins.tema}</span><Barra valor={(ins.n / 9) * 100} atraso={i * 0.1} /><b>{ins.n}/9</b>
          </div>
        ))}
      </Glass>
      <Glass hover={false}>
        <div className="rel-topo">
          <h3><Users size={18} /> Entrevistas</h3>
          <div className="filtros">
            {(['todos', 'familia', 'professor'] as const).map((f) => (
              <button key={f} className={filtro === f ? 'ativo' : ''} onClick={() => setFiltro(f)}>
                {filtro === f && <motion.span layoutId="filtro-ent" className="pilula" />}
                <span className="rot">{f === 'todos' ? 'Todas' : f === 'familia' ? 'Famílias (6)' : 'Professores (3)'}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div className="grade-ent" layout>
          <AnimatePresence mode="popLayout">
            {lista.map((e, i) => (
              <motion.article key={e.id} layout="position" className={`entrevista ${e.perfil}`}
                initial={{ opacity: 0, scale: 0.8, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 260, damping: 22, delay: i * 0.04 }}
                whileHover={{ y: -6, rotate: i % 2 ? 1 : -1, boxShadow: '0 20px 40px -20px rgba(194,65,12,.45)' }}>
                <Quote size={22} className="aspas" />
                <b>{e.quem}</b><small>{e.contexto}</small>
                <p>“{e.citacao}”</p>
                <div>{e.dores.map((d) => <span key={d} className="chip">{d}</span>)}</div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <Ficticio />
      </Glass>
      <AnimatedContent distance={80} duration={0.9} blur={8} scale={0.96}>
        <div className="glass-solido bloco">
          <h3>Análise SWOT</h3>
          <div className="swot">
            {SWOT_Q.map(([k, t, s, I], i) => (
              <motion.div key={k} className={`q ${k}`} initial={{ opacity: 0, rotateX: -70, y: 30 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12, type: 'spring', stiffness: 140, damping: 16 }} whileHover={{ scale: 1.03 }}>
                <b><I size={16} /> {t}</b><small>{s}</small>
                <ul>{swot[k].map((x) => <li key={x}>{x}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

/* ---------------- Ideação ---------------- */

function MapaMental() {
  const cx = 380, cy = 165;
  const ramos = [{ x: 150, y: 40, cor: '#f97316' }, { x: 610, y: 40, cor: '#c2410c' }, { x: 380, y: 290, cor: '#ea580c' }];
  const folhas = (i: number) => {
    const r = ramos[i];
    if (i === 2) return formatos[i].ideias.map((_, k) => ({ x: r.x - 230 + k * 230, y: r.y + 60 }));
    const dx = i === 0 ? -1 : 1;
    return formatos[i].ideias.map((_, k) => ({ x: r.x + dx * 40, y: r.y + 60 + k * 50 }));
  };
  const vp = { once: true, margin: '-60px' };
  return (
    <svg viewBox="0 0 760 375" className="mapa" role="img" aria-label="Mapa mental dos formatos possíveis">
      {ramos.map((r, i) => (
        <g key={i}>
          <motion.line x1={cx} y1={cy} x2={r.x} y2={r.y} stroke={r.cor} strokeWidth={3} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
            viewport={vp} transition={{ delay: 0.3 + i * 0.2, duration: 0.6 }} />
          {folhas(i).map((f, k) => (
            <motion.line key={k} x1={r.x} y1={r.y} x2={f.x} y2={f.y} stroke={r.cor} strokeWidth={1.5} strokeDasharray="4 3"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={vp} transition={{ delay: 1 + i * 0.2 + k * 0.1 }} />
          ))}
        </g>
      ))}
      <motion.g initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={vp} transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <rect x={cx - 120} y={cy - 28} width={240} height={56} rx={28} fill="#1c1917" />
        <text x={cx} y={cy - 3} textAnchor="middle" className="mm-c">Como informar a família</text>
        <text x={cx} y={cy + 16} textAnchor="middle" className="mm-c">sobre a evolução?</text>
      </motion.g>
      {ramos.map((r, i) => (
        <g key={'n' + i}>
          <motion.g initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={vp}
            transition={{ delay: 0.7 + i * 0.2, type: 'spring', stiffness: 260, damping: 14 }} style={{ transformOrigin: `${r.x}px ${r.y}px` }}
            whileHover={{ scale: 1.08 }}>
            <rect x={r.x - 85} y={r.y - 20} width={170} height={40} rx={20} fill={r.cor} />
            <text x={r.x} y={r.y + 5} textAnchor="middle" className="mm-r">{formatos[i].nome}</text>
          </motion.g>
          {folhas(i).map((f, k) => (
            <motion.g key={k} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
              transition={{ delay: 1.1 + i * 0.2 + k * 0.1 }} whileHover={{ scale: 1.06 }} style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
              <rect x={f.x - 92} y={f.y - 15} width={184} height={30} rx={15} className="mm-fb" stroke={r.cor} />
              <text x={f.x} y={f.y + 4} textAnchor="middle" className="mm-f">{formatos[i].ideias[k]}</text>
            </motion.g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Ideacao() {
  const total = (f: (typeof formatos)[number]) => criterios.reduce((s, c) => s + f.notas[c.id] * c.peso, 0);
  const max = criterios.reduce((s, c) => s + 5 * c.peso, 0);
  const melhor = Math.max(...formatos.map(total));
  return (
    <section className="col largo-col">
      <Glass hover={false}><h3><Lightbulb size={18} /> Mapa mental dos formatos possíveis</h3><p className="sub">Gerado em sessão de brainstorming com 2 professores e a coordenação</p><MapaMental /></Glass>
      <Glass hover={false}>
        <h3>Matriz de decisão</h3>
        <p className="sub">Notas de 1 a 5 em cada critério, multiplicadas pelo peso</p>
        {formatos.map((f, i) => {
          const t = total(f);
          return (
            <div key={f.nome} className={`placar ${t === melhor ? 'vence' : ''}`}>
              <div className="placar-nome">{t === melhor && <motion.span initial={{ rotate: -40, scale: 0 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, type: 'spring' }}><Crown size={16} /></motion.span>}{f.nome}</div>
              <Barra valor={(t / max) * 100} atraso={i * 0.15} fraca={t !== melhor} />
              <b><Numero to={t} />/{max}</b>
            </div>
          );
        })}
        <div className="scroll">
          <table className="tabela">
            <thead><tr><th>Critério</th><th className="n">Peso</th>{formatos.map((f) => <th key={f.nome} className="n">{f.nome}</th>)}</tr></thead>
            <tbody>
              {criterios.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <td>{c.nome}</td><td className="n">×{c.peso}</td>{formatos.map((f) => <td key={f.nome} className="n">{f.notas[c.id]}</td>)}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Glass>
      <AnimatedContent distance={60} direction="horizontal" duration={0.9} blur={6}>
        <StarBorder as="div" color="#f97316" trailColor="#fed7aa" theme="light" duration={7} className="decisao-borda">
          <div className="decisao">
            <h3><Sparkles size={18} /> Decisão: <GradientText colors={['#c2410c', '#f97316', '#fdba74', '#c2410c']} animationSpeed={5} className="inline-grad">combinar os formatos</GradientText></h3>
            <p>O <b>WhatsApp</b> tem o maior alcance, mas pouca profundidade; o <b>painel web</b> tem a informação mais rica. A solução escolhida usa o painel como fonte única e envia dele um <b>resumo semanal no WhatsApp</b> com link para os detalhes. O relatório em PDF fica como opção futura.</p>
          </div>
        </StarBorder>
      </AnimatedContent>
    </section>
  );
}

/* ---------------- Prototipação ---------------- */

export function Prototipacao() {
  return (
    <section className="col largo-col">
      <div className="grade-2">
        {rodadas.map((r, i) => (
          <Glass key={r.nome} className="kpi">
            <small>{r.nome} · {r.meio}</small>
            <b><Numero to={r.nota} decimals={1} /><i>/5</i></b>
            <span>satisfação média · {r.familias} famílias</span>
            <Barra valor={(r.nota / 5) * 100} atraso={i * 0.2} fraca={i === 0} />
          </Glass>
        ))}
      </div>
      <Glass hover={false}>
        <h3>Taxa de sucesso por tarefa</h3>
        <p className="sub">Famílias que concluíram a tarefa sem ajuda</p>
        <div className="legenda"><span className="r1">Rodada 1</span><span className="r2">Rodada 2</span></div>
        {tarefasTeste.map((t, i) => (
          <div key={t.tarefa} className="tarefa-t">
            <span>{t.tarefa}<small>{t.tempoSeg} s em média na rodada 2</small></span>
            <div>
              <div className="barra-l mini"><Barra valor={t.r1} fraca atraso={i * 0.1} /><b>{t.r1}%</b></div>
              <div className="barra-l mini"><Barra valor={t.r2} atraso={0.3 + i * 0.1} /><b>{t.r2}%</b></div>
            </div>
          </div>
        ))}
      </Glass>
      <div className="grade-2">
        <Glass>
          <h3>O que mudou entre as rodadas</h3>
          <ul className="lista">{mudancas.map((m, i) => (
            <motion.li key={m.antes} className="mudanca" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
              <s>{m.antes}</s>
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.2 }}><ArrowRight size={16} /></motion.span>
              <b>{m.depois}</b>
            </motion.li>
          ))}</ul>
        </Glass>
        <Glass>
          <h3>O que as famílias disseram</h3>
          {feedbacks.map((f, i) => (
            <motion.p key={f.quem} className="obs" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 200 }}>“{f.texto}”<small> — {f.quem}</small></motion.p>
          ))}
        </Glass>
      </div>
      <Ficticio />
    </section>
  );
}

/* ---------------- Requisitos e dados (SI) ---------------- */

export function Requisitos() {
  const [tipo, setTipo] = useState<'RF' | 'RNF'>('RF');
  return (
    <section className="col largo-col">
      <Glass hover={false}>
        <div className="rel-topo">
          <div><h3>Levantamento de requisitos</h3><p className="sub">Cada requisito aponta a entrevista ou teste que o originou e a tela que o atende</p></div>
          <div className="filtros">
            {(['RF', 'RNF'] as const).map((t) => (
              <button key={t} className={tipo === t ? 'ativo' : ''} onClick={() => setTipo(t)}>
                {tipo === t && <motion.span layoutId="filtro-req" className="pilula" />}
                <span className="rot">{t === 'RF' ? 'Funcionais' : 'Não funcionais'}</span>
              </button>
            ))}
          </div>
        </div>
        <table className="tabela stack">
          <thead><tr><th>ID</th><th>Requisito</th><th>Prioridade</th><th>Origem</th><th>Tela</th></tr></thead>
          <AnimatePresence mode="wait">
            <motion.tbody key={tipo} initial="a" animate="b" exit={{ opacity: 0, x: 20 }} variants={{ b: { transition: { staggerChildren: 0.05 } } }}>
              {requisitos.filter((r) => r.tipo === tipo).map((r) => (
                <motion.tr key={r.id} variants={{ a: { opacity: 0, x: -20 }, b: { opacity: 1, x: 0 } }}>
                  <td data-l="ID"><b className="rid">{r.id}</b></td><td data-l="Requisito">{r.descricao}</td>
                  <td data-l="Prioridade"><span className={`tag ${r.prioridade === 'Must' ? 'bad' : r.prioridade === 'Should' ? 'warn' : 'info'}`}>{r.prioridade}</span></td>
                  <td data-l="Origem">{r.origem}</td><td data-l="Tela">{r.tela}</td>
                </motion.tr>
              ))}
            </motion.tbody>
          </AnimatePresence>
        </table>
        <p className="ficticio">Prioridade pelo método MoSCoW: Must (obrigatório), Should (importante), Could (desejável).</p>
      </Glass>
      <Glass hover={false}>
        <h3>Histórias de usuário</h3>
        <div className="historias">{historias.map((h, i) => (
          <motion.div key={h} className="historia" initial={{ opacity: 0, y: 20, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring' }} whileHover={{ y: -4, rotate: i % 2 ? -1 : 1 }}>{h}</motion.div>
        ))}</div>
      </Glass>
      <Glass hover={false}>
        <h3>Modelo de dados</h3>
        <p className="sub">Entidades do painel, alinhadas às já existentes na plataforma de aulas</p>
        <div className="grade-er">
          {entidades.map((e, i) => (
            <motion.div key={e.nome} className="entidade" initial={{ opacity: 0, y: 30, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 220, damping: 18 }}
              whileHover={{ y: -6, boxShadow: '0 18px 30px -16px rgba(194,65,12,.5)' }}>
              <b>{e.nome}</b>
              <ul>{e.campos.map((c) => {
                const [k, ...r] = c.split(' ');
                const chave = k === 'PK' || k === 'FK' || k === 'PK/FK';
                return <li key={c}>{chave ? <><em>{k === 'FK' ? <Link2 size={10} /> : <KeyRound size={10} />}{k}</em>{r.join(' ')}</> : c}</li>;
              })}</ul>
            </motion.div>
          ))}
        </div>
        <h4>Relacionamentos</h4>
        <div className="scroll"><table className="tabela">
          <tbody>{relacoes.map(([a, c, b, d], i) => (
            <motion.tr key={a + b} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <td><b>{a}</b></td><td className="card-n">{c}</td><td><b>{b}</b></td><td className="sub-td">{d}</td>
            </motion.tr>
          ))}</tbody>
        </table></div>
      </Glass>
    </section>
  );
}
