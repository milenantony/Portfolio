"use client";

import SiClaudecode from "@icons-pack/react-simple-icons/icons/SiClaudecode";
import SiDocker from "@icons-pack/react-simple-icons/icons/SiDocker";
import SiFastapi from "@icons-pack/react-simple-icons/icons/SiFastapi";
import SiGit from "@icons-pack/react-simple-icons/icons/SiGit";
import SiLinux from "@icons-pack/react-simple-icons/icons/SiLinux";
import SiMongodb from "@icons-pack/react-simple-icons/icons/SiMongodb";
import SiNodedotjs from "@icons-pack/react-simple-icons/icons/SiNodedotjs";
import SiPostgresql from "@icons-pack/react-simple-icons/icons/SiPostgresql";
import SiPython from "@icons-pack/react-simple-icons/icons/SiPython";
import SiReact from "@icons-pack/react-simple-icons/icons/SiReact";
import { Cloud, Pause, Play, Terminal } from "lucide-react";
import { useState } from "react";

const tools = [
  { name: "Python", Icon: SiPython },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "React", Icon: SiReact },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Git", Icon: SiGit },
  { name: "Docker", Icon: SiDocker },
  { name: "Codex", Icon: Terminal },
  { name: "Claude Code", Icon: SiClaudecode },
  { name: "Linux", Icon: SiLinux },
  { name: "AWS", Icon: Cloud },
];

export function SkillRibbon() {
  const [paused, setPaused] = useState(false);
  const ToggleIcon = paused ? Play : Pause;

  return (
    <div className="glass overflow-hidden rounded-2xl py-5">
      <div className="mb-4 flex items-center justify-between gap-4 px-5 sm:px-6">
        {/* <h3 className="font-semibold">Tools and technologies I use to build intelligent applications and reliable software.</h3> */}
        <button
          type="button"
          aria-label={paused ? "Play skills animation" : "Pause skills animation"}
          onClick={() => setPaused((wasPaused) => !wasPaused)}
          className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-border)] hover:border-[var(--color-accent)] motion-reduce:hidden"
        >
          <ToggleIcon size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="overflow-hidden">
        <div className="skills-track" data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={duplicate ? "skills-list motion-reduce:hidden" : "skills-list"}
            >
              {tools.map(({ name, Icon }) => (
                <li
                  key={name}
                  className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-2.5 text-sm font-medium"
                >
                  <Icon aria-hidden="true" size={20} className="text-[var(--color-accent)]" />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
