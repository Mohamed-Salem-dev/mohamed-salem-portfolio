import { useTranslations } from "next-intl";
import type { SkillGroupData } from "@/types/content";
import { Reveal } from "@/components/animations/Reveal";

interface SkillGroupProps {
  group: SkillGroupData;
  index: number;
}

export function SkillGroup({ group, index }: SkillGroupProps) {
  const t = useTranslations("skills.groups");

  return (
    <Reveal
      as="article"
      delay={(index % 2) * 0.06}
      className="group grid gap-5 border-t border-line py-8 sm:grid-cols-[3rem_14rem_1fr] sm:gap-8 sm:py-10"
    >
      <span className="font-mono text-xs text-faint tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="text-lg font-medium tracking-[-0.02em] text-fg sm:text-xl">
        {t(`${group.id}.title`)}
      </h3>

      <ul className="flex flex-wrap gap-x-3 gap-y-2.5">
        {group.items.map((item, itemIndex) => (
          <li
            key={`${item}-${itemIndex}`}
            className="flex items-center gap-3 text-[0.9rem] leading-relaxed text-muted"
          >
            <span>{item}</span>
            {itemIndex !== group.items.length - 1 ? (
              <span className="text-faint/60" aria-hidden="true">
                ·
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
