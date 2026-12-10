import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from 'motion/react';
import {
  Bell, BookOpenCheck, CalendarDays, ChartNoAxesCombined, ClipboardList, Database, House, Lightbulb,
  MessageCircle, MonitorSmartphone, Search, Sparkles, Target, CalendarClock, X, CheckCircle2, Flame,
  type LucideIcon,
} from 'lucide-react';
import './App.css';
import { aluno, aulas, evolucao, notificacoes, professores, relatorios } from './data';
import type { Aula, EvolucaoMensal, StatusAula } from './types';
import { Ideacao, Imersao, Prototipacao, Requisitos, ResumoView, VisaoGeral } from './Projeto';
import { Barra, Glass, Nivel, Numero, Tag, item, pagina } from './ui';
import Aurora from './rb/Aurora';
import ClickSpark from './rb/ClickSpark';
import SplitText from './rb/SplitText';
import BlurText from './rb/BlurText';
import GradientText from './rb/GradientText';
import ShinyText from './rb/ShinyText';
import RotatingText from './rb/RotatingText';
import Magnet from './rb/Magnet';
import StarBorder from './rb/StarBorder';

type View = 'inicio' | 'resumo' | 'relatorios' | 'agenda' | 'evolucao' | 'avisos'
  | 'problema' | 'imersao' | 'ideacao' | 'prototipo' | 'si';

const VIEWS: { id: View; label: string; icon: LucideIcon; grupo: 'painel' | 'projeto'; titulo?: string }[] = [
  { id: 'inicio', label: 'Início', icon: House, grupo: 'painel', titulo: 'Olá, família!' },
  { id: 'resumo', label: 'Resumo semanal', icon: Sparkles, grupo: 'painel' },
  { id: 'relatorios', label: 'Relatórios de aula', icon: ClipboardList, grupo: 'painel' },
  { id: 'agenda', label: 'Agenda', icon: CalendarDays, grupo: 'painel' },
  { id: 'evolucao', label: 'Evolução', icon: ChartNoAxesCombined, grupo: 'painel' },
  { id: 'avisos', label: 'Avisos', icon: Bell, grupo: 'painel' },
  { id: 'problema', label: 'Visão geral e ODS', icon: Target, grupo: 'projeto', titulo: 'Visão geral do projeto' },
  { id: 'imersao', label: 'Imersão', icon: Search, grupo: 'projeto', titulo: 'Imersão: entrevistas e SWOT' },
  { id: 'ideacao', label: 'Ideação', icon: Lightbulb, grupo: 'projeto', titulo: 'Ideação: formatos possíveis' },
  { id: 'prototipo', label: 'Prototipação', icon: MonitorSmartphone, grupo: 'projeto', titulo: 'Prototipação: testes' },
  { id: 'si', label: 'Requisitos e dados', icon: Database, grupo: 'projeto', titulo: 'Requisitos e modelo de dados' },
];
const lerHash = (): View => {
  const h = location.hash.slice(1);
  return (VIEWS.some((v) => v.id === h) ? h : 'inicio') as View;
};

const fmtData = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
const fmtHora = (iso: string) =>
  new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const nomeProf = (id: string) => professores.find((p) => p.id === id)?.nome ?? '—';

const STATUS: Record<StatusAula, { txt: string; cls: string }> = {
  realizada: { txt: 'Realizada', cls: 'ok' },
  agendada: { txt: 'Agendada', cls: 'info' },
  reagendada: { txt: 'Reagendada', cls: 'warn' },
  falta: { txt: 'Falta', cls: 'bad' },
};
const CORES = ['#f97316', '#c2410c', '#fdba74'];

function Grafico({ dados }: { dados: EvolucaoMensal[] }) {
  const [foco, setFoco] = useState<{ d: number; i: number } | null>(null);
  const W = 640, H = 260, P = 36;
  const meses = dados[0].meses.map((m) => m.mes);
  const x = (i: number) => P + (i * (W - 2 * P)) / (meses.length - 1);
  const y = (v: number) => H - P - ((v - 4) / 6) * (H - 2 * P - 20);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="grafico" role="img" aria-label="Evolução das médias por disciplina">
      <defs>
        {CORES.map((c, k) => (
          <linearGradient key={k} id={`g${k}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={c} stopOpacity={0.28} /><stop offset="1" stopColor={c} stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      {[4, 6, 8, 10].map((v) => (
        <g key={v}><line x1={P} x2={W - P} y1={y(v)} y2={y(v)} className="grade" /><text x={8} y={y(v) + 4} className="eixo">{v}</text></g>
      ))}
      {meses.map((m, i) => <text key={m} x={x(i)} y={H - 10} textAnchor="middle" className="eixo">{m}</text>)}
      {dados.map((d, k) => {
        const pts = d.meses.map((m, i) => `${x(i)},${y(m.media)}`);
        return (
          <g key={d.disciplina} opacity={foco && foco.d !== k ? 0.3 : 1} style={{ transition: 'opacity .25s' }}>
            <motion.path d={`M${pts.join(' L')} L${x(meses.length - 1)},${H - P} L${x(0)},${H - P} Z`} fill={`url(#g${k})`}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.9 + k * 0.2, duration: 0.8 }} />
            <motion.path d={`M${pts.join(' L')}`} fill="none" stroke={CORES[k]} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.4, delay: k * 0.25, ease: 'easeInOut' }} />
            {d.meses.map((m, i) => (
              <motion.circle key={i} cx={x(i)} cy={y(m.media)} r={foco?.d === k && foco.i === i ? 8 : 5} fill="#fff" stroke={CORES[k]} strokeWidth={3}
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.4 + k * 0.25 + i * 0.15, type: 'spring', stiffness: 400 }}
                onMouseEnter={() => setFoco({ d: k, i })} onMouseLeave={() => setFoco(null)} style={{ cursor: 'pointer' }} />
            ))}
            <rect x={P + k * 130} y={2} width={12} height={12} rx={6} fill={CORES[k]} />
            <text x={P + k * 130 + 18} y={12} className="rotulo">{d.disciplina}</text>
          </g>
        );
      })}
      <AnimatePresence>
        {foco && (
          <motion.g key={`${foco.d}-${foco.i}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <rect x={x(foco.i) - 46} y={y(dados[foco.d].meses[foco.i].media) - 44} width={92} height={28} rx={8} fill="#1c1917" />
            <text x={x(foco.i)} y={y(dados[foco.d].meses[foco.i].media) - 25} textAnchor="middle" className="tip">
              {dados[foco.d].meses[foco.i].mes}: {dados[foco.d].meses[foco.i].media.toFixed(1)}
            </text>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

function LinhaAula({ a, i = 0 }: { a: Aula; i?: number }) {
  const s = STATUS[a.status];
  return (
    <motion.li className="aula" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 24 }} whileHover={{ x: 6 }}>
      <div className="quando"><b>{fmtData(a.data)}</b><span>{fmtHora(a.data)}</span></div>
      <div className="oque"><b>{a.disciplina}</b><span>{nomeProf(a.professorId)} · {a.duracaoMin} min</span></div>
      <Tag cls={s.cls}>{s.txt}</Tag>
    </motion.li>
  );
}

function Modal({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  const [enviado, setEnviado] = useState(false);
  useEffect(() => { if (!aberto) setEnviado(false); }, [aberto]);
  return (
    <AnimatePresence>
      {aberto && (
        <motion.div className="fundo-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={fechar}>
          <motion.div className="modal glass-solido" role="dialog" aria-modal="true" aria-label="Solicitar reagendamento"
            initial={{ scale: 0.85, y: 40, opacity: 0, rotateX: 18 }} animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}>
            <button className="fechar" onClick={fechar} aria-label="Fechar"><X size={18} /></button>
            <AnimatePresence mode="wait">
              {enviado ? (
                <motion.div key="ok" className="ok-box" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  <motion.span initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}>
                    <CheckCircle2 size={56} color="#f97316" />
                  </motion.span>
                  <h3>Pedido registrado</h3>
                  <p className="sub">O professor recebe o pedido e confirma o novo horário pelo WhatsApp. (Simulação)</p>
                </motion.div>
              ) : (
                <motion.form key="f" exit={{ opacity: 0, x: -30 }} onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
                  <h3>Solicitar reagendamento</h3>
                  <label>Aula<select>{aulas.filter((a) => a.status === 'agendada').map((a) => <option key={a.id}>{a.disciplina} · {fmtData(a.data)}</option>)}</select></label>
                  <label>Melhor período<select><option>Tarde (14h–18h)</option><option>Noite (18h–21h)</option><option>Sábado de manhã</option></select></label>
                  <label>Motivo (opcional)<textarea rows={3} placeholder="Ex.: consulta médica" /></label>
                  <button className="btn" type="submit">Enviar pedido</button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [view, setViewState] = useState<View>(lerHash);
  const [lidas, setLidas] = useState<string[]>(() => notificacoes.filter((n) => n.lida).map((n) => n.id));
  const [modal, setModal] = useState(false);
  useEffect(() => {
    const on = () => setViewState(lerHash());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const setView = (v: string) => { location.hash = v; setViewState(v as View); scrollTo({ top: 0, behavior: 'smooth' }); };
  const atual = VIEWS.find((v) => v.id === view)!;
  const projeto = atual.grupo === 'projeto';

  const passadas = useMemo(() => aulas.filter((a) => a.status === 'realizada' || a.status === 'falta'), []);
  const futuras = useMemo(() => aulas.filter((a) => a.status === 'agendada' || a.status === 'reagendada'), []);
  const realizadas = passadas.filter((a) => a.status === 'realizada').length;
  const frequencia = Math.round((realizadas / passadas.length) * 100);
  const mediaCompreensao = relatorios.reduce((s, r) => s + r.compreensao, 0) / relatorios.length;
  const naoLidas = notificacoes.filter((n) => !lidas.includes(n.id)).length;

  const navBotao = (v: (typeof VIEWS)[number]) => {
    const Icone = v.icon;
    return (
      <motion.button key={v.id} className={view === v.id ? 'ativo' : ''} onClick={() => setView(v.id)}
        whileHover="hover" whileTap={{ scale: 0.95 }} initial="normal">
        {view === v.id && <motion.span layoutId="pilula" className="pilula" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
        <motion.span className="ico" variants={{ normal: { rotate: 0 }, hover: { rotate: [0, -14, 12, -6, 0], scale: 1.15 } }} transition={{ duration: 0.5 }}>
          <Icone size={18} strokeWidth={2.2} />
        </motion.span>
        <span className="rot">{v.label}</span>
        {v.id === 'avisos' && naoLidas > 0 && (
          <motion.em key={naoLidas} initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} className="badge">{naoLidas}</motion.em>
        )}
      </motion.button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark sparkColor={['#f97316', '#fb923c', '#fdba74']} sparkCount={10} sparkRadius={26} sparkSize={12} glow={0.6} ring>
        <div className="ceu" aria-hidden="true">
          <Aurora colorStops={['#fdba74', '#f97316', '#fed7aa']} amplitude={1.1} blend={0.6} speed={0.6} lightMode opacity={0.85} />
          <span className="bolha-bg b1" /><span className="bolha-bg b2" /><span className="bolha-bg b3" />
        </div>
        <div className="app">
          <motion.aside className="menu glass-solido" initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
            <div className="marca">
              <motion.span className="logo" animate={{ rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                whileHover={{ scale: 1.15, rotate: 180 }}>M</motion.span>
              <div>
                <GradientText colors={['#c2410c', '#f97316', '#fdba74', '#f97316', '#c2410c']} animationSpeed={6} className="nome-marca">Master</GradientText>
                <small>Painel da Família</small>
              </div>
            </div>
            <LayoutGroup>
              <nav>
                <small className="grupo">Painel da família</small>
                {VIEWS.filter((v) => v.grupo === 'painel').map(navBotao)}
                <small className="grupo">Sobre o projeto</small>
                {VIEWS.filter((v) => v.grupo === 'projeto').map(navBotao)}
              </nav>
            </LayoutGroup>
            <div className="integra">
              <small>Integrado com</small>
              {['Plataforma de aulas', 'WhatsApp da Master', 'Agenda dos professores'].map((t, i) => (
                <span key={t}><motion.i animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }} />{t}</span>
              ))}
            </div>
          </motion.aside>

          <main>
            <header className="topo">
              <div>
                <SplitText key={view} text={atual.titulo ?? atual.label} tag="h1" textAlign="left" splitType="chars" delay={28}
                  duration={0.7} trigger="load" effect="rise" className="titulo" />
                <BlurText key={'s' + view} text={projeto ? 'Design Thinking aplicado a Sistemas de Informação · ODS 4.1' : `${aluno.nome} · ${aluno.serie}`}
                  animateBy="words" direction="top" delay={60} trigger="load" className="subtitulo" />
              </div>
              {projeto ? (
                <motion.span className="chip-topo" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <BookOpenCheck size={16} /> Documentação do projeto
                </motion.span>
              ) : (
                <motion.div className="resp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="foco">Em foco:
                    <RotatingText texts={['Matemática', 'Física', 'Química', 'Português']} rotationInterval={2400} mainClassName="rot-txt"
                      staggerDuration={0.02} splitBy="characters" />
                  </span>
                  <motion.span className="avatar" whileHover={{ scale: 1.12, rotate: 8 }}>RA</motion.span>
                </motion.div>
              )}
            </header>

            <AnimatePresence mode="wait">
              <motion.div key={view} variants={pagina} initial="inicio" animate="fim" exit="sai">
                {view === 'inicio' && (
                  <section className="grade-inicio">
                    <Glass className="kpi"><small>Frequência no mês</small><b><Numero to={frequencia} suffix="%" /></b><span>{realizadas} de {passadas.length} aulas</span><Barra valor={frequencia} /></Glass>
                    <Glass className="kpi"><small>Compreensão média</small><b><Numero to={mediaCompreensao} decimals={1} /><i>/5</i></b><span>avaliada pelos professores</span><Barra valor={(mediaCompreensao / 5) * 100} atraso={0.15} /></Glass>
                    <Glass className="kpi"><small>Próximas aulas</small><b><Numero to={futuras.length} /></b><span>nos próximos 7 dias</span><Barra valor={(futuras.length / 5) * 100} atraso={0.3} /></Glass>
                    <motion.div variants={item} className="largo destaque" whileHover={{ scale: 1.01 }}>
                      <div className="destaque-brilho" />
                      <ShinyText text="Resumo da semana" color="#ffedd5" shineColor="#ffffff" speed={2.5} className="shiny" />
                      <p>{notificacoes[0].texto}</p>
                      <Magnet padding={60} magnetStrength={3}>
                        <button className="btn-claro" onClick={() => setView('resumo')}>Ver relatório semanal completo →</button>
                      </Magnet>
                    </motion.div>
                    <Glass>
                      <h3>Último relatório</h3>
                      <p className="sub">{relatorios[0].conteudo}</p>
                      <div className="linha"><span>Compreensão</span><Nivel valor={relatorios[0].compreensao} /></div>
                      <div className="linha"><span>Participação</span><Nivel valor={relatorios[0].participacao} /></div>
                      <p className="obs">“{relatorios[0].observacao}”</p>
                    </Glass>
                    <Glass className="span2">
                      <h3>Próximas aulas</h3>
                      <ul className="lista">{futuras.map((a, i) => <LinhaAula key={a.id} a={a} i={i} />)}</ul>
                    </Glass>
                  </section>
                )}

                {view === 'resumo' && <ResumoView />}
                {view === 'problema' && <VisaoGeral ir={setView} />}
                {view === 'imersao' && <Imersao />}
                {view === 'ideacao' && <Ideacao />}
                {view === 'prototipo' && <Prototipacao />}
                {view === 'si' && <Requisitos />}

                {view === 'relatorios' && (
                  <section className="col">
                    {relatorios.map((r) => {
                      const a = aulas.find((x) => x.id === r.aulaId)!;
                      return (
                        <Glass key={r.aulaId} className="relatorio">
                          <div className="rel-topo">
                            <div><b className="disc">{a.disciplina}</b> · {fmtData(a.data)}<p className="sub">{nomeProf(a.professorId)}</p></div>
                            <Tag cls="ok">Aula realizada</Tag>
                          </div>
                          <p><b>Conteúdo:</b> {r.conteudo}</p>
                          <div className="dupla">
                            <div className="linha"><span>Compreensão</span><Nivel valor={r.compreensao} /></div>
                            <div className="linha"><span>Participação</span><Nivel valor={r.participacao} /></div>
                          </div>
                          {r.tarefaDeCasa && <p className="tarefa"><ClipboardList size={16} /> Tarefa: {r.tarefaDeCasa}</p>}
                          <p className="obs">“{r.observacao}”</p>
                        </Glass>
                      );
                    })}
                  </section>
                )}

                {view === 'agenda' && (
                  <section className="grade-2">
                    <Glass>
                      <h3>Próximas</h3>
                      <ul className="lista">{futuras.map((a, i) => <LinhaAula key={a.id} a={a} i={i} />)}</ul>
                      <div className="cta">
                        <StarBorder as="button" color="#f97316" trailColor="#fdba74" theme="light" duration={5} onClick={() => setModal(true)}>
                          <CalendarClock size={16} /> Solicitar reagendamento
                        </StarBorder>
                      </div>
                    </Glass>
                    <Glass><h3>Histórico do mês</h3><ul className="lista">{passadas.map((a, i) => <LinhaAula key={a.id} a={a} i={i} />)}</ul></Glass>
                  </section>
                )}

                {view === 'evolucao' && (
                  <section className="col">
                    <Glass hover={false}>
                      <h3>Média de desempenho por disciplina</h3>
                      <p className="sub">Calculada a partir das avaliações dos professores em cada aula (escala 0–10). Passe o mouse nos pontos.</p>
                      <Grafico dados={evolucao} />
                    </Glass>
                    <div className="grade-3">
                      {evolucao.map((d) => {
                        const ini = d.meses[0].media, fim = d.meses[d.meses.length - 1].media;
                        return (
                          <Glass key={d.disciplina} className="kpi">
                            <small>{d.disciplina}</small><b><Numero to={fim} decimals={1} /></b>
                            <span className="sobe"><Flame size={14} /> +{(fim - ini).toFixed(1)} desde setembro</span>
                          </Glass>
                        );
                      })}
                    </div>
                  </section>
                )}

                {view === 'avisos' && (
                  <section className="col">
                    <LayoutGroup>
                      {[...notificacoes].sort((a, b) => Number(lidas.includes(a.id)) - Number(lidas.includes(b.id))).map((n) => {
                        const lida = lidas.includes(n.id);
                        return (
                          <motion.article layout="position" key={n.id} variants={item} className={`aviso glass-solido ${lida ? '' : 'novo'}`}
                            whileHover={{ scale: 1.015 }} transition={{ layout: { type: 'spring', stiffness: 300, damping: 30 } }}>
                            <span className={`canal canal-${n.canal}`}>{n.canal === 'whatsapp' ? <><MessageCircle size={14} /> WhatsApp</> : <><Bell size={14} /> Painel</>}</span>
                            <div className="aviso-txt"><b>{n.titulo}</b><p>{n.texto}</p><small>{fmtData(n.data)} · {fmtHora(n.data)}</small></div>
                            {!lida && (
                              <motion.button className="btn-s" whileTap={{ scale: 0.9 }} onClick={() => setLidas((l) => [...l, n.id])}>Marcar como lido</motion.button>
                            )}
                          </motion.article>
                        );
                      })}
                    </LayoutGroup>
                  </section>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
        <Modal aberto={modal} fechar={() => setModal(false)} />
      </ClickSpark>
    </MotionConfig>
  );
}
