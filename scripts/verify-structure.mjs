import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const required = [
  "src/components/layout/Navbar.tsx",
  "src/components/layout/MobileMenu.tsx",
  "src/components/layout/Footer.tsx",
  "src/components/sections/HeroSection.tsx",
  "src/components/sections/AboutSection.tsx",
  "src/components/sections/StatsSection.tsx",
  "src/components/sections/ExperienceSection.tsx",
  "src/components/sections/SkillsSection.tsx",
  "src/components/sections/ProjectsSection.tsx",
  "src/components/sections/EducationSection.tsx",
  "src/components/sections/LanguagesSection.tsx",
  "src/components/sections/ContactSection.tsx",
  "src/content/projects.ts",
  "src/content/experience.ts",
  "src/content/skills.ts",
  "src/content/education.ts",
  "messages/en.json",
  "messages/ar.json",
];

let failed = false;
for (const file of required) {
  const exists = fs.existsSync(path.join(root, file));
  console.log(`${exists ? "OK" : "MISSING"}  ${file}`);
  if (!exists) failed = true;
}

const page = fs.readFileSync(
  path.join(root, "src/app/[locale]/page.tsx"),
  "utf8",
);
const sectionImports = [...page.matchAll(/from "@\/components\/sections\/(\w+)"/g)].map(
  (m) => m[1],
);
console.log(`page.tsx section imports: ${sectionImports.join(", ")}`);
if (sectionImports.length !== 9) {
  console.error("Expected exactly 9 section imports in page.tsx");
  failed = true;
}

process.exit(failed ? 1 : 0);
