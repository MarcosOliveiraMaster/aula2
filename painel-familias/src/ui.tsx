// Peças visuais compartilhadas: vidro, animações e componentes React Bits.
import { motion, useInView, type Variants } from 'motion/react';
import { useRef, type CSSProperties, type ReactNode } from 'react';
import SpotlightCard from './rb/SpotlightCard';
import CountUp from './rb/CountUp';
import type { NivelCompreensao } from './types';

export const LARANJA = '#f97316';

export const pagina: Variants = {
  inicio: { opacity: 0, y: 24, filter: 'blur(8px)' },
  fim: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { staggerChildren: 0.07, delayChildren: 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  sai: { opacity: 0, y: -16, filter: 'blur(6px)', transition: { duration: 0.22 } },
};

export const item: Variants = {
  inicio: { opacity: 0, y: 28, scale: 0.97 },
  fim: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 220, damping: 24 } },
};

const vidro = {
  '--spotlight-card-surface': 'rgba(255,255,255,0.58)',
  '--spotlight-card-border': 'linear-gradient(140deg, rgba(255,255,255,.95), rgba(253,186,116,.55) 60%, rgba(255,255,255,.7))',
  '--spotlight-card-shadow': '0 1px 0 rgba(255,255,255,.9) inset, 0 24px 48px -28px rgba(194,65,12,.35)',
} as CSSProperties;

/** Cartão de vidro: SpotlightCard (React Bits) + entrada e elevação com motion. */
export function Glass({ children, className = '', style, hover = true, ...rest }:
  { children: ReactNode; className?: string; style?: CSSProperties; hover?: boolean; id?: string }) {
  return (
    <motion.div variants={item} whileHover={hover ? { y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } } : undefined}
      className={`glass-wrap ${className}`} {...rest}>
      <SpotlightCard theme="light" spotlightColor={LARANJA} intensity={0.5} spotlightSize={320} borderGlow={0.9}
        className="glass" style={{ ...vidro, ...style }}>
        {children}
      </SpotlightCard>
    </motion.div>
  );
}

export function Numero({ to, decimals = 0, suffix = '', prefix = '' }: { to: number; decimals?: number; suffix?: string; prefix?: string }) {
  return <CountUp to={to} decimals={decimals} suffix={suffix} prefix={prefix} duration={1.6} separator="." trigger="load" />;
}

/** Barra horizontal que cresce quando entra na tela. */
export function Barra({ valor, cor = 'var(--lj)', atraso = 0, fraca = false }: { valor: number; cor?: string; atraso?: number; fraca?: boolean }) {
  return (
    <div className="trilho">
      <motion.i initial={{ width: 0 }} whileInView={{ width: `${valor}%` }} viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.1, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: fraca ? 'rgba(249,115,22,.28)' : cor }} />
    </div>
  );
}

export function Nivel({ valor }: { valor: NivelCompreensao }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true });
  return (
    <span className="nivel" aria-label={`${valor} de 5`} ref={ref}>
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.i key={n} className={n <= valor ? 'on' : ''}
          initial={{ scaleX: 0, opacity: 0 }} animate={visto ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ delay: 0.1 + n * 0.08, type: 'spring', stiffness: 400, damping: 18 }} />
      ))}
    </span>
  );
}

export const Ficticio = () => (
  <motion.p className="ficticio" variants={item}>Dados fictícios, criados para demonstrar o protótipo.</motion.p>
);

/** Tag de status com pequeno "pop" de entrada. */
export function Tag({ cls, children }: { cls: string; children: ReactNode }) {
  return (
    <motion.span className={`tag ${cls}`} initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }} transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.15 }}>
      {children}
    </motion.span>
  );
}
