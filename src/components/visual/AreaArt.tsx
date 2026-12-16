import type { CSSProperties, ReactNode } from "react";
import type { AreaId } from "@/data/areas";

/*
 * One drawing per knowledge area, each showing a principle of that area. They
 * pin to the home board and to the front page of each section. On hover or
 * focus of their specimen (.specimen) the drawing moves to show the principle
 * at work. All CSS, and decorative: the principle is also written as text.
 */

const note = (n: string, x0: string, y0: string, a0: string, x1: string, y1: string) =>
  ({ "--n": n, "--x0": x0, "--y0": y0, "--a0": a0, "--x1": x1, "--y1": y1 }) as CSSProperties;

export const areaArt: Record<AreaId, { principle: string; art: ReactNode }> = {
  ui: {
    principle: "Space in steps of 8",
    art: (
      <span className="stack8 grid">
        <i style={{ "--wd": "100%", "--m0": "0px", "--m1": "0px" } as CSSProperties} />
        <i style={{ "--wd": "70%", "--m0": "5px", "--m1": "8px" } as CSSProperties} />
        <i style={{ "--wd": "100%", "--m0": "13px", "--m1": "24px" } as CSSProperties} />
        <i style={{ "--wd": "55%", "--m0": "7px", "--m1": "8px" } as CSSProperties} />
        <span className="mono relative mt-2 block h-4">
          <span className="off absolute inset-0">gaps 5 · 13 · 7</span>
          <span className="on absolute inset-0">gaps 8 · 24 · 8</span>
        </span>
      </span>
    ),
  },
  a11y: {
    principle: "Body text at 4.5:1",
    art: (
      <span className="contrast-art relative">
        <span className="aa">Aa</span>
        <span className="before rl-label absolute bottom-1.5 right-1.5">1.97:1</span>
        <span className="after rl-label absolute bottom-1.5 right-1.5">17.75:1</span>
      </span>
    ),
  },
  research: {
    principle: "Group what you hear",
    art: (
      <span className="notes block">
        <span style={note("#fff4a8", "4%", "10%", "-12deg", "0%", "0%")} />
        <span style={note("#ffffff", "58%", "4%", "9deg", "58%", "0%")} />
        <span style={note("#fff4a8", "30%", "50%", "14deg", "22%", "0%")} />
        <span style={note("#ffffff", "70%", "56%", "-8deg", "80%", "0%")} />
        <span style={note("#fff4a8", "2%", "62%", "6deg", "0%", "44%")} />
        <span style={note("#ffffff", "40%", "14%", "-4deg", "58%", "44%")} />
      </span>
    ),
  },
  patterns: {
    principle: "Keep the list in view",
    art: (
      <span className="mini-page block">
        <span className="rows">
          <i />
          <i />
          <i style={{ width: "70%" }} />
          <i />
          <i style={{ width: "55%" }} />
        </span>
        <span className="drawer" />
      </span>
    ),
  },
  tools: {
    principle: "Scale type by a ratio",
    art: (
      <span className="scale-art">
        {[
          ["1rem", "1rem"],
          ["1.35rem", "1.5rem"],
          ["1.8rem", "2.25rem"],
          ["2.4rem", "3.375rem"],
        ].map(([s0, s1]) => (
          <span key={s0} style={{ "--s0": s0, "--s1": s1 } as CSSProperties}>
            A
          </span>
        ))}
      </span>
    ),
  },
  workspace: {
    principle: "Know the next step",
    art: (
      <span className="ticks">
        {[true, true, false, false].map((done, i) => (
          <span key={i}>
            <b className={done ? "done" : ""} />
            <i style={{ width: `${[90, 70, 80, 60][i]}%`, flex: "none" }} />
          </span>
        ))}
      </span>
    ),
  },
  singapore: {
    principle: "Format numbers the local way",
    art: (
      <span className="sg-art grid gap-1.5">
        {["+65 9123 4567", "S 049315", "S1234567D"].map((v, i) => (
          <span key={v} className="relative block h-7">
            <span className="off absolute inset-0">{["91234567", "s049315", "s1234567d"][i]}</span>
            <span className="on absolute inset-0">{v}</span>
          </span>
        ))}
      </span>
    ),
  },
};
