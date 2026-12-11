import { useTranslations } from "next-intl";
import { skillGroups } from "@/content/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SkillGroup } from "@/components/skills/SkillGroup";

export function SkillsSection() {
  const t = useTranslations();

  return (
    <section
      id="skills"
      data-section="skills"
      className="scroll-mt-24 bg-surface py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label={t("skills.label")}
          heading={t("skills.heading")}
          intro={t("skills.intro")}
        />

        <div className="mt-16 border-b border-line">
          {skillGroups.map((group, index) => (
            <SkillGroup key={group.id} group={group} index={index} />
          ))}
        </div>

        <Reveal>
          <p className="mt-8 max-w-2xl border-s-2 border-accent ps-5 text-sm leading-relaxed text-muted">
            {t("skills.aiNote")}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
