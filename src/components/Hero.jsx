import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useMotionValue, useTransform, animate } from 'framer-motion';
import { ArrowDown, FileText } from 'lucide-react';
import { GithubIcon, LinkedInIcon } from './Icons';
import { about } from '../data';
import styles from './Hero.module.css';

const EASE = [0.22, 1, 0.36, 1];
const NAME = "ADIB AHMED";
const ROLE = "Full-Stack & Mobile App Developer";
// The name is drawn as an outline, then ink fills it in; the fill follows the cursor.
function InkName({ text, reduce }) {
  const ref = useRef(null);
  const fill = useMotionValue(reduce ? 100 : 0);
  const clip = useTransform(fill, (p) => `inset(-10% ${100 - p}% -10% 0)`);
  useEffect(() => {
    if (reduce) return;
    const c = animate(fill, 100, { duration: 0.7, delay: 0.15, ease: [0.65, 0, 0.35, 1] });
    return () => c.stop();
  }, [fill, reduce]);
  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    animate(fill, Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)), { duration: 0.12, ease: "easeOut" });
  };
  return (
    <h1 className={styles.name} aria-label={text}>
      <span ref={ref} className={styles.ink} onMouseMove={onMove}
        onMouseLeave={() => !reduce && animate(fill, 100, { duration: 0.35, ease: "easeOut" })}>
        <span className={styles.inkOutline} aria-hidden>{text}</span>
        <motion.span className={styles.inkFill} style={{ clipPath: clip }} aria-hidden>{text}</motion.span>
      </span>
    </h1>
  );
}

// A thin accent line sweeps across, uncovering the role behind it.
function RevealRole({ text, reduce }) {
  return (
    <div className={styles.roleWrap}>
      <motion.h2 className={styles.role}
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 0.9, delay: 0.85, ease: EASE }}>
        {text}
      </motion.h2>
      {!reduce && (
        <motion.span className={styles.sweep} aria-hidden
          initial={{ left: "0%", opacity: 1 }}
          animate={{ left: "100%", opacity: [1, 1, 0] }}
          transition={{ duration: 0.9, delay: 0.85, ease: EASE, opacity: { duration: 1.2, delay: 0.85, times: [0, 0.75, 1] } }} />
      )}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.grid} aria-hidden />
      <div className={styles.glow} aria-hidden />
      <div className={styles.beam} aria-hidden />

      <div className={`container ${styles.content}`}>
        <motion.div className={styles.tag}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Available for work
        </motion.div>

        <InkName text={NAME} reduce={reduce} />
        <div className={styles.roleRow}>
          <RevealRole text={ROLE} reduce={reduce} />
        </div>
        <motion.p className={styles.focus}
          initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.6 }}>
          Building SaaS applications
        </motion.p>

        <motion.p className={styles.bio}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          CSE graduate from Islamic University of Technology. I solve problems I've actually run into with whatever tools fit, not chasing what's flashy, just what's needed. Currently focused on computer vision and full-stack engineering.
        </motion.p>

        <motion.div className={styles.actions}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          <button className={styles.btnPrimary}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View My Projects
          </button>
          <a href={about.github} target="_blank" rel="noreferrer" className={styles.btnGhost}>
            <GithubIcon size={16} /> GitHub
          </a>
          <a href={about.linkedin} target="_blank" rel="noreferrer" className={styles.btnGhost}>
            <LinkedInIcon size={16} /> LinkedIn
          </a>
          <a href={about.resume} target="_blank" rel="noreferrer" className={styles.btnGhost}>
            <FileText size={16} /> Resume
          </a>
        </motion.div>

        <motion.div className={styles.stats}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
          {[["5", "Projects Shipped"], ["5", "Problem Domains"], [about.graduated, "Graduated"]].map(([n, l]) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statNum}>{n}</span>
              <span className={styles.statLabel}>{l}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.button className={styles.scroll}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
        <ArrowDown size={18} />
      </motion.button>
    </section>
  );
}
