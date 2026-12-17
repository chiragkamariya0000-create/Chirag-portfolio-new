"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Car3D, SKILL_PARTS } from "./Car3D";

// The Garage: the original interactive 3D car. Click a part (or a tab) to see that skill category.
export function GarageStage() {
  const { skills } = portfolioData;
  const [id, setId] = useState(skills[0].id);
  const cat = skills.find((c) => c.id === id) ?? skills[0];
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div className="h-[340px] sm:h-[440px]">
        <Car3D
          parts={SKILL_PARTS}
          onPick={setId}
          active={id}
          view={[-3, 3, 3]}
          hint="Click a part to see its skills"
          fallback={<p className="p-6 text-sm">3D view unavailable. Pick a category from the tabs.</p>}
        />
      </div>
      <div>
        <div className="mgn-garage-tabs">
          {skills.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === id} onClick={() => setId(c.id)}>
              {c.category.split(" ")[0]}
            </button>
          ))}
        </div>
        <h3 className="mgn-display mt-5 text-4xl sm:text-5xl" style={{ color: "var(--fg)" }}>{cat.category}</h3>
        <div className="mgn-garage-pills" aria-live="polite">
          {cat.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
