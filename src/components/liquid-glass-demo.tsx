"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

type LiquidGlassDemoProps = {
  shape?: "circle" | "pill";
  scale?: number;
  aberration?: number;
  bevelDepth?: number;
  frost?: number;
  tint?: number;
  headingTop?: string;
  headingBottom?: string;
  heightClass?: string;
};

export default function LiquidGlassDemo({
  shape = "circle",
  scale = 48,
  aberration = 14,
  bevelDepth = 37,
  frost = 0.4,
  tint = 0.12,
  headingTop = "NABIL",
  headingBottom = "DEVELOPER",
  heightClass = "h-[36rem]",
}: LiquidGlassDemoProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const size = shape === "pill" ? { w: 320, h: 120 } : { w: 200, h: 200 };

  return (
    <div
      ref={constraintsRef}
      dir="ltr"
      className={`relative ${heightClass} w-full overflow-hidden bg-[#060b18]`}
    >
      {/* Vibrant ambient lighting for rich glass refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 28%, rgba(37, 99, 235, 0.42) 0%, transparent 52%), radial-gradient(circle at 78% 22%, rgba(139, 92, 246, 0.42) 0%, transparent 50%), radial-gradient(circle at 65% 82%, rgba(239, 68, 68, 0.28) 0%, transparent 48%), radial-gradient(circle at 20% 80%, rgba(14, 165, 233, 0.28) 0%, transparent 46%)",
        }}
      />

      {/* Crisp React code backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-1 gap-x-8 gap-y-5 overflow-hidden p-6 font-code text-[11px] leading-[1.65] select-none sm:grid-cols-2 sm:p-8 sm:text-xs lg:grid-cols-3"
      >
        <pre className="whitespace-pre-wrap text-slate-300/65">
          <span className="text-violet-400">import</span> {"{ "}
          <span className="text-sky-300">useState</span>,{" "}
          <span className="text-sky-300">useEffect</span> {"}"}{" "}
          <span className="text-violet-400">from</span>{" "}
          <span className="text-emerald-300">&apos;react&apos;</span>;{"\n\n"}
          <span className="text-violet-400">export default function</span>{" "}
          <span className="text-blue-300">App</span>() {"{\n"}
          {"  "}<span className="text-violet-400">const</span> [count, setCount] ={" "}
          <span className="text-sky-300">useState</span>(
          <span className="text-amber-300">0</span>);{"\n"}
          {"  "}<span className="text-sky-300">useEffect</span>(() =&gt; {"{\n"}
          {"    "}document.title ={" "}
          <span className="text-emerald-300">&apos;NABIL ATIF&apos;</span>;{"\n"}
          {"  }"}, [count]);{"\n\n"}
          {"  "}<span className="text-violet-400">return</span> ({"\n"}
          {"    "}&lt;<span className="text-rose-400">main</span>{" "}
          <span className="text-sky-300">className</span>=
          <span className="text-emerald-300">&quot;hero-grid&quot;</span>&gt;{"\n"}
          {"      "}&lt;<span className="text-blue-300">Navbar</span> /&gt;{"\n"}
          {"      "}&lt;<span className="text-blue-300">Hero</span> /&gt;{"\n"}
          {"    "}&lt;/<span className="text-rose-400">main</span>&gt;{"\n"}
          {"  "});{"\n"}
          {"}"}
        </pre>

        <pre className="hidden whitespace-pre-wrap text-slate-300/65 sm:block">
          <span className="text-violet-400">const</span>{" "}
          <span className="text-blue-300">ProjectCard</span> = ({"{ "}
          title, stack, url {"}"}) =&gt; ({"\n"}
          {"  "}&lt;<span className="text-rose-400">article</span>{" "}
          <span className="text-sky-300">className</span>=
          <span className="text-emerald-300">&quot;card-glass&quot;</span>&gt;{"\n"}
          {"    "}&lt;<span className="text-rose-400">h3</span>&gt;{"{"}title{"}"}&lt;/
          <span className="text-rose-400">h3</span>&gt;{"\n"}
          {"    "}&lt;<span className="text-rose-400">ul</span>&gt;{"\n"}
          {"      "}{"{"}stack.<span className="text-sky-300">map</span>((tech) =&gt; ({"\n"}
          {"        "}&lt;<span className="text-rose-400">li</span>{" "}
          <span className="text-sky-300">key</span>={"{"}tech{"}"}&gt;{"{"}tech{"}"}&lt;/
          <span className="text-rose-400">li</span>&gt;{"\n"}
          {"      "})){"}"}{"\n"}
          {"    "}&lt;/<span className="text-rose-400">ul</span>&gt;{"\n"}
          {"    "}&lt;<span className="text-rose-400">a</span>{" "}
          <span className="text-sky-300">href</span>={"{"}url{"}"}&gt;View Live&lt;/
          <span className="text-rose-400">a</span>&gt;{"\n"}
          {"  "}&lt;/<span className="text-rose-400">article</span>&gt;{"\n"}
          );
        </pre>

        <pre className="hidden whitespace-pre-wrap text-slate-300/65 lg:block">
          <span className="text-violet-400">export async function</span>{" "}
          <span className="text-blue-300">useApi</span>(endpoint) {"{\n"}
          {"  "}<span className="text-violet-400">const</span> res ={" "}
          <span className="text-violet-400">await</span>{" "}
          <span className="text-sky-300">fetch</span>(endpoint);{"\n"}
          {"  "}<span className="text-violet-400">if</span> (!res.ok) {"{\n"}
          {"    "}<span className="text-violet-400">throw new</span>{" "}
          <span className="text-amber-300">Error</span>(
          <span className="text-emerald-300">&apos;Request failed&apos;</span>);{"\n"}
          {"  }"}{"\n"}
          {"  "}<span className="text-violet-400">return</span> res.
          <span className="text-sky-300">json</span>();{"\n"}
          {"}\n\n"}
          <span className="text-slate-400">{"//"} Full-Stack React Architecture</span>{"\n"}
          <span className="text-violet-400">const</span> stack = [{"\n"}
          {"  "}<span className="text-emerald-300">&apos;React.js&apos;</span>,{" "}
          <span className="text-emerald-300">&apos;Next.js&apos;</span>,{"\n"}
          {"  "}<span className="text-emerald-300">&apos;Node.js&apos;</span>,{" "}
          <span className="text-emerald-300">&apos;Express.js&apos;</span>,{"\n"}
          ];
        </pre>

        <pre className="whitespace-pre-wrap text-slate-300/60">
          <span className="text-violet-400">function</span>{" "}
          <span className="text-blue-300">Button</span>({"{"} label, onClick {"}"}) {"{\n"}
          {"  "}<span className="text-violet-400">return</span> ({"\n"}
          {"    "}&lt;<span className="text-rose-400">button</span>{"\n"}
          {"      "}<span className="text-sky-300">type</span>=
          <span className="text-emerald-300">&quot;button&quot;</span>{"\n"}
          {"      "}<span className="text-sky-300">onClick</span>={"{"}onClick{"}"}{"\n"}
          {"      "}<span className="text-sky-300">className</span>=
          <span className="text-emerald-300">&quot;btn-primary&quot;</span>{"\n"}
          {"    "}&gt;{"\n"}
          {"      "}{"{"}label{"}"}{"\n"}
          {"    "}&lt;/<span className="text-rose-400">button</span>&gt;{"\n"}
          {"  "});{"\n"}
          {"}"}
        </pre>

        <pre className="hidden whitespace-pre-wrap text-slate-300/60 sm:block">
          <span className="text-violet-400">const</span>{" "}
          <span className="text-blue-300">ThemeProvider</span> = ({"{"} children {"}"}) =&gt; {"{\n"}
          {"  "}<span className="text-violet-400">const</span> [mode, setMode] ={" "}
          <span className="text-sky-300">useState</span>(
          <span className="text-emerald-300">&apos;dark&apos;</span>);{"\n"}
          {"  "}<span className="text-violet-400">const</span> toggle = () =&gt;{"\n"}
          {"    "}setMode((m) =&gt; (m ==={" "}
          <span className="text-emerald-300">&apos;dark&apos;</span> ?{" "}
          <span className="text-emerald-300">&apos;light&apos;</span> :{" "}
          <span className="text-emerald-300">&apos;dark&apos;</span>));{"\n\n"}
          {"  "}<span className="text-violet-400">return</span> ({"\n"}
          {"    "}&lt;<span className="text-blue-300">ThemeCtx.Provider</span>{" "}
          <span className="text-sky-300">value</span>={"{{"} mode, toggle {"}}"}&gt;{"\n"}
          {"      "}{"{"}children{"}"}{"\n"}
          {"    "}&lt;/<span className="text-blue-300">ThemeCtx.Provider</span>&gt;{"\n"}
          {"  "});{"\n"}
          {"};"}
        </pre>

        <pre className="hidden whitespace-pre-wrap text-slate-300/60 lg:block">
          <span className="text-violet-400">import</span>{" "}
          <span className="text-sky-300">{"{ createRoot }"}</span>{" "}
          <span className="text-violet-400">from</span>{" "}
          <span className="text-emerald-300">&apos;react-dom/client&apos;</span>;{"\n"}
          <span className="text-violet-400">import</span>{" "}
          <span className="text-blue-300">App</span>{" "}
          <span className="text-violet-400">from</span>{" "}
          <span className="text-emerald-300">&apos;./App.jsx&apos;</span>;{"\n\n"}
          <span className="text-sky-300">createRoot</span>(document.
          <span className="text-sky-300">getElementById</span>(
          <span className="text-emerald-300">&apos;root&apos;</span>)).
          <span className="text-sky-300">render</span>({"\n"}
          {"  "}&lt;<span className="text-blue-300">React.StrictMode</span>&gt;{"\n"}
          {"    "}&lt;<span className="text-blue-300">App</span> /&gt;{"\n"}
          {"  "}&lt;/<span className="text-blue-300">React.StrictMode</span>&gt;{"\n"}
          );
        </pre>
      </div>

      {/* Subtle vignette so center headline pops clearly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,11,24,0.45)_0%,rgba(6,11,24,0.18)_62%,rgba(6,11,24,0.55)_100%)]"
      />

      {/* Big Center Typography */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none sm:p-8">
        <p className="font-brand text-6xl leading-[0.88] font-extrabold italic tracking-[0.04em] text-white uppercase drop-shadow-[0_6px_28px_rgba(37,99,235,0.45)] sm:text-7xl md:text-8xl lg:text-9xl">
          {headingTop}
          {headingBottom ? (
            <>
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-white to-violet-300 bg-clip-text text-transparent">
                {headingBottom}
              </span>
            </>
          ) : null}
        </p>
        <div className="mt-8 grid w-full max-w-md grid-cols-12 gap-1.5">
          {Array.from({ length: 48 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full bg-gradient-to-r from-blue-400/85 via-white/90 to-violet-400/85"
            />
          ))}
        </div>
      </div>

      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
        className="absolute top-1/2 left-1/2 cursor-grab touch-none active:cursor-grabbing"
        style={{
          width: size.w,
          height: size.h,
          marginLeft: -size.w / 2,
          marginTop: -size.h / 2,
        }}
      >
        <LiquidGlass
          radius={size.h / 2}
          scale={scale}
          aberration={aberration}
          bevelDepth={bevelDepth}
          frost={frost}
          tint={tint}
          className="size-full shadow-[0_12px_40px_rgb(0_0_0/0.25),inset_0_1px_0_rgb(255_255_255/0.5)]"
        />
      </motion.div>
    </div>
  );
}
