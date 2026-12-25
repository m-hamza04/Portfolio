import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/content";

const STACK_STEP = 22;

function computeStack(heights, viewportHeight) {
  const count = heights.length;
  if (count === 0) return { tops: [], stuck: [] };

  const eligible = heights.map((height) => height > 0 && height <= viewportHeight);

  let step = STACK_STEP;
  for (let i = 1; i < count; i += 1) {
    if (!eligible[i]) continue;
    step = Math.min(step, Math.floor((viewportHeight - heights[i]) / i));
  }
  step = Math.max(0, step);

  let stackHeight = 0;
  for (let i = 0; i < count; i += 1) {
    if (!eligible[i]) continue;
    stackHeight = Math.max(stackHeight, i * step + heights[i]);
  }

  const base = Math.max(0, (viewportHeight - stackHeight) / 2);
  const tops = heights.map((height, i) => (eligible[i] ? base + i * step : 0));
  const stuck = heights.map((height, i) => eligible[i] && height > 0);

  return { tops, stuck };
}

function StickyProjectCard({ project, index, top, sticky, onHeight }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const update = () => onHeight(index, el.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => observer.disconnect();
  }, [index, onHeight]);

  return (
    <motion.a
      ref={ref}
      href={project.github}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      style={sticky ? { top: `${top}px` } : undefined}
      className={`group block mb-5 last:mb-0 bg-surface border border-line rounded-lg p-6 shadow-[0_-16px_24px_0_rgba(2,6,16,0.55)] transition-colors hover:border-accent/50 ${sticky ? "sticky" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h3 className="font-display font-semibold text-lg group-hover:text-accent transition-colors">
          {project.name}
        </h3>
        <span className="font-mono text-[10px] text-accent bg-accent/10 px-2 py-0.5 rounded">
          {project.tag.toUpperCase()}
        </span>
      </div>

      <p className="text-muted text-sm leading-relaxed mb-4 max-w-2xl">{project.description}</p>

      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 mb-4">
        {project.highlights.map((h) => (
          <li key={h} className="text-[13px] text-muted flex gap-2">
            <span className="text-accent">–</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-muted border-t border-line pt-3">
        <span>
          <span className="text-text">{project.stat.value}</span> {project.stat.label.toUpperCase()}
        </span>
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [heights, setHeights] = useState([]);
  const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight);

  useLayoutEffect(() => {
    const updateViewport = () => setViewportHeight(window.innerHeight);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const handleHeight = useCallback((index, height) => {
    setHeights((previous) => {
      if (previous[index] === height) return previous;
      const next = [...previous];
      next[index] = height;
      return next;
    });
  }, []);

  const { tops, stuck } = useMemo(
    () => computeStack(heights, viewportHeight),
    [heights, viewportHeight]
  );

  return (
    <section id="work" className="px-6 py-24 border-t border-line">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[auto_1fr] gap-10">
        <p className="font-mono text-xs text-accent tracking-wide md:sticky md:top-6 self-start">
          03 / WORK
        </p>

        <div className="flex flex-col">
          {projects.map((p, i) => (
            <StickyProjectCard
              key={p.name}
              project={p}
              index={i}
              top={tops[i] ?? 0}
              sticky={Boolean(stuck[i])}
              onHeight={handleHeight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
