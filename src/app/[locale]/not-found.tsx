import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main id="main" className="flex min-h-screen items-center bg-bg">
      <Container className="py-24 text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-5 text-4xl font-medium tracking-tight text-fg sm:text-6xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">{t("description")}</p>
        <Button asChild className="mt-9">
          <Link href="/">{t("backHome")}</Link>
        </Button>
      </Container>
    </main>
  );
}
