import { notFound } from "next/navigation";
import LegacyRuntime from "@/components/LegacyRuntime";
import { originalPageNames, originalPages } from "@/generated/page-registry";

import catalog from "@/content/services.json";
import { editorialVisibility } from "@/content/editorial-visibility";

export const dynamicParams = false;

const isHostingerExport = process.env.WCDA_EXPORT_TARGET === "hostinger";

function originalPageName(legacyPage: string) {
  return isHostingerExport ? `${legacyPage}.html` : legacyPage;
}

export function generateStaticParams() {
  return originalPageNames
    .filter((legacyPage) => legacyPage !== "404.html" && legacyPage !== "index.html")
    .map((legacyPage) => ({
      legacyPage: isHostingerExport ? legacyPage.slice(0, -".html".length) : legacyPage,
    }));
}

function resolveService(file: string) {
  const active = catalog.find(service => service.href === file);
  const inactive = file.startsWith("services-details") && !active && !editorialVisibility.legacyServiceCatalog;
  return { active, inactive };
}

export async function generateMetadata({ params }: { params: Promise<{ legacyPage: string }> }) {
  const { active, inactive } = resolveService(originalPageName((await params).legacyPage));
  if (active) return { title: active.titleSEO, description: active.description };
  if (inactive) return { title: "Dental Services | West Caldwell Dental Arts", robots: { index: false } };
  return {};
}

export default async function OriginalPageRoute({
  params,
}: {
  params: Promise<{ legacyPage: string }>;
}) {
  const { legacyPage } = await params;
  const file = originalPageName(legacyPage);
  const page = originalPages[resolveService(file).inactive ? "services.html" : file];
  if (!page) notFound();
  const PageComponent = page.component;

  return (
    <LegacyRuntime>
      <PageComponent />
    </LegacyRuntime>
  );
}
