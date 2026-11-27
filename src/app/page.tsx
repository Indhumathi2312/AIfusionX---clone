import type { Metadata } from "next";
import { getThemeBySlug } from "@/data/themes";
import { ThemeShowcaseShell } from "@/components/theme-switcher/ThemeShowcaseShell";

interface HomePageProps {
  searchParams: Promise<{ theme?: string; noframe?: string }>;
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const resolved = await searchParams;
  const activeTheme = getThemeBySlug(resolved.theme);

  return {
    title: `VamTam themes | ${activeTheme.name}`,
  };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolved = await searchParams;
  const activeTheme = getThemeBySlug(resolved.theme);
  const initialFrameRemoved = resolved.noframe === "1";

  return (
    <ThemeShowcaseShell
      initialThemeSlug={activeTheme.slug}
      initialFrameRemoved={initialFrameRemoved}
    />
  );
}
