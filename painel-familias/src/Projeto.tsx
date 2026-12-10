import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import {
  ArrowRight, BookOpen, CalendarRange, Check, CheckCheck, ClipboardCheck, Copy, Crown, Eye, GraduationCap, Heart,
  House, KeyRound, Link2, Lightbulb, Lock, MessageCircle, MonitorSmartphone, PackageCheck, ShieldAlert, Sparkles,
  Target, ThumbsDown, ThumbsUp, Timer, TrendingUp, TriangleAlert, Users,
} from 'lucide-react';
import { aluno } from './data';
import {
  aulasObservadas, criterios, cronograma, entidades, entregas, entrevistados, formatos, historias, metas,
  participantes, relacoes, requisitos, resumoSemanal as rs, roteiroTeste, roteiros, sobre, swot, telasPrototipo, temas, citaram, comentariosProfessores, decisoes,
  type Grupo,
} from './projeto';
import type { StatusHabilidade } from './types';
import { Barra, Glass, Numero, Tag, item } from './ui';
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

/* ---------------- Peças comuns do projeto ---------------- */

const totalParticipantes = participantes.reduce((s, p) => s + p.n, 0);
const CORES_P = ['#fdba74', '#fb923c', '#f97316', '#c2410c'];

/** Rosca animada com os participantes por grupo. */
function RoscaParticipantes() {
  const R = 70, C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="rosca-wrap">
      <svg viewBox="0 0 200 200" className="rosca" role="img" aria-label={`Participantes por grupo, total ${totalParticipantes}`}>
        <circle cx={100} cy={100} r={R} fill="none" stroke="rgba(249,115,22,.1)" strokeWidth={26} />
        {participantes.map((p, i) => {
          const frac = p.n / totalParticipantes;
          const ini = acc; acc += frac;
          return (
            <motion.circle key={p.grupo} cx={100} cy={100} r={R} fill="none" stroke={CORES_P[i]} strokeWidth={26}
              strokeDasharray={`${frac * C - 3} ${C}`} transform={`rotate(${ini * 360 - 90} 100 100)`}
              initial={{ strokeDashoffset: frac * C }} whileInView={{ strokeDashoffset: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.2, ease: 'easeOut' }} />
          );
        })}
        <text x={100} y={98} textAnchor="middle" className="rosca-n">{totalParticipantes}</text>
        <text x={100} y={120} textAnchor="middle" className="rosca-t">participantes</text>
      </svg>
      <ul className="rosca-leg">
        {participantes.map((p, i) => (
          <li key={p.grupo}>
            <i style={{ background: CORES_P[i] }} />
            <span><b>{p.grupo}</b><small>{p.nota}</small></span>
            <Barra valor={(p.n / 5) * 100} cor={CORES_P[i]} atraso={0.2 + i * 0.1} />
            <b className="n">{p.n}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Privacidade() {
  return (
    <motion.p className="privacidade" variants={item}>
      <Lock size={14} /> Nomes de alunos e responsáveis foram substituídos para proteger sua identidade (LGPD).
    </motion.p>
  );
}

/** Rodapé "Sobre o projeto", mostrado em todas as telas. */
export function Rodape() {
  return (
    <footer className="rodape glass-solido">
      <div>
        <b>{sobre.projeto}</b>
        <span>Aluno: {sobre.aluno} · Matrícula {sobre.matricula} · {sobre.ies}</span>
      </div>
      <div>
        <span>Instituição parceira: <b>{sobre.parceira}</b> · CNPJ {sobre.cnpj}</span>
        <span>Período: {sobre.periodo}</span>
      </div>
    </footer>
  );
}

/* ---------------- Projeto: visão geral ---------------- */

const ETAPAS = [
  { id: 'problema', nome: 'Problema', txt: 'Pais sem visibilidade clara da evolução do filho entre as aulas.' },
  { id: 'imersao', nome: 'Imersão', txt: '9 entrevistas (3 responsáveis, 5 professores, 1 direção) e 3 aulas observadas.' },
  { id: 'ideacao', nome: 'Ideação', txt: 'Mapa mental com 3 formatos e matriz de decisão.' },
  { id: 'prototipo', nome: 'Prototipação', txt: 'Painel web e resumo semanal no WhatsApp.' },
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
        <Glass hover={false}>
          <h3><Users size={18} /> Participantes do projeto</h3>
          <p className="sub">Total de {totalParticipantes} pessoas envolvidas entre {sobre.periodo}</p>
          <RoscaParticipantes />
        </Glass>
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
      </div>
      <Glass hover={false}>
        <h3><CalendarRange size={18} /> Linha do tempo do projeto</h3>
        <p className="sub">{sobre.periodo} · Master Educação</p>
        <ol className="tempo">
          {cronograma.map((c, i) => (
            <motion.li key={c.semana} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 200, damping: 20 }}>
              <motion.span className="tempo-ponto" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, type: 'spring', stiffness: 400 }}>{i + 1}</motion.span>
              <small>{c.datas ? `${c.semana} · ${c.datas}` : c.semana}</small>
              <b>{c.etapa}</b>
              <ul>{c.atividades.map((a) => <li key={a}>{a}</li>)}</ul>
            </motion.li>
          ))}
        </ol>
      </Glass>
      <Glass hover={false}>
        <h3><Lightbulb size={18} /> Decisões tomadas a partir dos dados</h3>
        <p className="sub">Do relatório de tomada de decisão entregue à Master</p>
        <div className="decisoes">
          {decisoes.map((d, i) => (
            <motion.div key={d.titulo} className="decisao-card" initial={{ opacity: 0, y: 24, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 220, damping: 20 }} whileHover={{ y: -5 }}>
              <span className="num">{i + 1}</span>
              <b>{d.titulo}</b>
              <small>Base: {d.base}</small>
              <p>{d.acao}</p>
            </motion.div>
          ))}
        </div>
      </Glass>
      <div className="grade-2">
        <Glass>
          <h3><Target size={18} /> Metas do piloto (próxima etapa)</h3>
          <p className="sub">Indicadores que serão medidos quando o painel for implantado com as famílias</p>
          {metas.map((m, i) => (
            <div key={m.nome} className="indicador">
              <span>{m.nome}</span>
              <motion.b initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, type: 'spring', stiffness: 300 }}>meta {m.meta}</motion.b>
            </div>
          ))}
        </Glass>
        <Glass>
          <h3><PackageCheck size={18} /> Resultados e entregas à Master</h3>
          <ul className="entregas">
            {entregas.map((e, i) => (
              <motion.li key={e.nome} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}>
                <Check size={16} /><span><b>{e.nome}</b>{e.txt}</span>
              </motion.li>
            ))}
          </ul>
        </Glass>
      </div>
      <Privacidade />
    </section>
  );
}

/* ---------------- Imersão ---------------- */

const SWOT_Q = [
  ['forcas', 'Forças', 'Interno · positivo', Sparkles], ['fraquezas', 'Fraquezas', 'Interno · negativo', TriangleAlert],
  ['oportunidades', 'Oportunidades', 'Externo · positivo', TrendingUp], ['ameacas', 'Ameaças', 'Externo · negativo', ShieldAlert],
] as const;

const GRUPOS: { id: 'todos' | Grupo; nome: string }[] = [
  { id: 'todos', nome: 'Todas (9)' }, { id: 'familia', nome: 'Famílias (3)' },
  { id: 'professor', nome: 'Professores (5)' }, { id: 'direcao', nome: 'Direção (1)' },
];
const NOME_GRUPO: Record<Grupo, string> = { familia: 'Responsáveis', professor: 'Professores', direcao: 'Direção' };

export function Imersao() {
  const [filtro, setFiltro] = useState<'todos' | Grupo>('todos');
  const lista = entrevistados.filter((e) => filtro === 'todos' || e.grupo === filtro);
  const roteirosVisiveis = (Object.keys(roteiros) as Grupo[]).filter((g) => filtro === 'todos' || g === filtro);
  return (
    <section className="col largo-col">
      <div className="grade-3">
        <Glass className="kpi"><small>Entrevistas</small><b><Numero to={9} /></b><span>3 responsáveis · 5 professores · 1 direção</span></Glass>
        <Glass className="kpi"><small>Aulas observadas</small><b><Numero to={3} /></b><span>2 de Matemática · 1 de Biologia</span></Glass>
        <Glass className="kpi"><small>Participantes</small><b><Numero to={totalParticipantes} /></b><span>alunos, responsáveis, professores e direção</span></Glass>
      </div>
      <Glass hover={false}>
        <div className="rel-topo">
          <h3><Users size={18} /> Entrevistas</h3>
          <div className="filtros">
            {GRUPOS.map((g) => (
              <button key={g.id} className={filtro === g.id ? 'ativo' : ''} onClick={() => setFiltro(g.id)}>
                {filtro === g.id && <motion.span layoutId="filtro-ent" className="pilula" />}
                <span className="rot">{g.nome}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div className="grade-ent" layout>
          <AnimatePresence mode="popLayout">
            {lista.map((e, i) => (
              <motion.article key={e.id} layout="position" className={`entrevista ${e.grupo}`}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 260, damping: 22, delay: i * 0.03 }}
                whileHover={{ y: -6, boxShadow: '0 20px 40px -20px rgba(194,65,12,.45)' }}>
                <span className="ent-id">{e.id}</span>
                <b>{e.quem}</b><small>{e.papel}</small>
                <p>“{e.frase}”</p>
                <div>{e.temas.map((t) => <span key={t} className="chip">{temas.find((x) => x.id === t)!.tema}</span>)}</div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <h4>Roteiro das entrevistas</h4>
        <div className="grade-3 roteiros">
          {roteirosVisiveis.map((g) => (
            <motion.div key={g} className="roteiro" layout="position" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <b>{NOME_GRUPO[g]}</b>
              <ul>{roteiros[g].map((q) => <li key={q}>{q}</li>)}</ul>
            </motion.div>
          ))}
        </div>
      </Glass>
      <Glass hover={false}>
        <h3><Eye size={18} /> Aulas observadas</h3>
        <p className="sub">O que cada aula mostrou que poderia chegar à família pelo painel</p>
        <div className="grade-3">
          {aulasObservadas.map((a, i) => (
            <motion.div key={a.aluno} className="obs-aula" initial={{ opacity: 0, rotateY: -40 }} whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 140, damping: 16 }} whileHover={{ y: -5 }}>
              <span className={`tag ${a.disciplina === 'Biologia' ? 'info' : 'ok'}`}>{a.disciplina}</span>
              <b>{a.aluno}</b>
              <small><BookOpen size={13} /> {a.tema}</small>
              <p><span>Informar à família:</span> {a.informar}</p>
            </motion.div>
          ))}
        </div>
      </Glass>
      <Glass hover={false}>
        <h3>Temas mais citados nas entrevistas</h3>
        <p className="sub">Mapa de afinidade: quantos dos 9 entrevistados citaram cada tema, e quem</p>
        {[...temas].sort((x, y) => citaram(y.id).length - citaram(x.id).length).map((t, i) => {
          const quem = citaram(t.id);
          return (
            <div key={t.id} className="tema-l">
              <div className="barra-l"><span>{t.tema}</span><Barra valor={(quem.length / 9) * 100} atraso={i * 0.1} /><b>{quem.length}/9</b></div>
              <div className="quem">{quem.map((q) => <span key={q.id} className={`chip-g ${q.grupo}`}>{q.id}</span>)}</div>
            </div>
          );
        })}
        <div className="legenda-g"><span className="chip-g familia">F</span> família <span className="chip-g professor">P</span> professor(a) <span className="chip-g direcao">D</span> direção</div>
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
      <Privacidade />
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
      <Glass hover={false}><h3><Lightbulb size={18} /> Mapa mental dos formatos possíveis</h3><p className="sub">Gerado em sessão com 5 professores e a direção da Master</p><MapaMental /></Glass>
      <Glass hover={false}>
        <h3>Matriz de decisão</h3>
        <p className="sub">Notas de 1 a 5 em cada critério, multiplicadas pelo peso (máximo {max})</p>
        {formatos.map((f, i) => {
          const t = total(f);
          return (
            <div key={f.nome} className={`placar ${t === melhor ? 'vence' : ''}`}>
              <div className="placar-nome">{t === melhor && <motion.span initial={{ rotate: -40, scale: 0 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2, type: 'spring' }}><Crown size={16} /></motion.span>}{f.nome}</div>
              <Barra valor={(t / max) * 100} atraso={i * 0.15} fraca={t !== melhor} />
              <b>{t}/{max}</b>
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
              <tr className="total"><td>Total ponderado</td><td className="n">/{max}</td>{formatos.map((f) => <td key={f.nome} className="n"><b>{total(f)}</b></td>)}</tr>
            </tbody>
          </table>
        </div>
      </Glass>
      <AnimatedContent distance={60} direction="horizontal" duration={0.9} blur={6}>
        <StarBorder as="div" color="#f97316" trailColor="#fed7aa" theme="light" duration={7} className="decisao-borda">
          <div className="decisao">
            <h3><Sparkles size={18} /> Decisão: <GradientText colors={['#c2410c', '#f97316', '#fdba74', '#c2410c']} animationSpeed={5} className="inline-grad">combinar os formatos</GradientText></h3>
            <p>O <b>WhatsApp</b> teve a maior nota ({melhor}/{max}) pelo alcance, mas tem pouca profundidade; o <b>painel web</b> tem a informação mais rica. Por isso a solução combina os dois: o painel é a fonte única e envia um <b>resumo semanal no WhatsApp</b> com link para os detalhes. O relatório em PDF fica como opção futura.</p>
          </div>
        </StarBorder>
      </AnimatedContent>
    </section>
  );
}

/* ---------------- Prototipação ---------------- */

export function Prototipacao({ ir }: { ir: (v: string) => void }) {
  return (
    <section className="col largo-col">
      <Glass hover={false}>
        <h3><MonitorSmartphone size={18} /> Telas do protótipo</h3>
        <p className="sub">Clique em uma tela para abri-la. As telas usam dados fictícios para demonstração.</p>
        <div className="telas">
          {telasPrototipo.map((t, i) => (
            <motion.button key={t.id} className="tela" onClick={() => ir(t.id)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }} whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <b>{t.nome}</b><span>{t.txt}</span><ArrowRight size={16} className="tela-seta" />
            </motion.button>
          ))}
        </div>
      </Glass>
      <div className="grade-2">
        <Glass>
          <h3><ClipboardCheck size={18} /> Roteiro de teste com as famílias</h3>
          <p className="sub">Tarefas pedidas aos responsáveis. Todos os participantes olharam e usaram o painel.</p>
          <ol className="dicas">{roteiroTeste.map((t, i) => (
            <motion.li key={t.tarefa} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <span className="num">{i + 1}</span><span className="flex1">{t.tarefa}</span>{t.concluiram && <b className="res">{t.concluiram}</b>}
            </motion.li>
          ))}</ol>
        </Glass>
        <Glass>
          <h3><Timer size={18} /> Teste com professores</h3>
          <p className="sub">Registro da aula no formulário do professor, depois da aplicação do software</p>
          <div className="indicador"><span>Tempo médio para preencher o formulário da aula<small>5 professores</small></span><b>≈ 4 min</b></div>
          <div className="indicador"><span>Meta para o piloto</span><b>≤ 2 min</b></div>
          <p className="nota-campos">O tempo medido no teste ficou acima da meta de 2 minutos definida para o piloto.</p>
          <p className="nota-campos"><b>Campos previstos</b> (modelo de dados): conteúdo, compreensão (1–5), participação (1–5), tarefa de casa e observação.</p>
          <h4><MessageCircle size={16} /> O que os professores disseram</h4>
          {comentariosProfessores.map((c, i) => (
            <motion.p key={c.quem} className="obs" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}>“{c.texto}”<small> — {c.quem}</small></motion.p>
          ))}
        </Glass>
      </div>
      <Privacidade />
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
          <div><h3>Levantamento de requisitos</h3><p className="sub">Cada requisito aponta as entrevistas que o originaram (F = família, P = professor, D = direção) e a tela que o atende</p></div>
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
        <p className="sub">Entidades do painel, alinhadas às já existentes na plataforma de aulas da Master</p>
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
