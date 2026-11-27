"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getThemeBySlug } from "@/data/themes";
import { trackEvent } from "@/lib/analytics";
import type { ThemeItem } from "@/types/theme";
import { TopBar } from "@/components/layout/TopBar";
import { ThemePreviewFrame } from "@/components/theme-switcher/ThemePreviewFrame";

interface ThemeShowcaseShellProps {
  initialThemeSlug: string;
  initialFrameRemoved?: boolean;
}

export function ThemeShowcaseShell({
  initialThemeSlug,
  initialFrameRemoved = false,
}: ThemeShowcaseShellProps) {
  const [activeSlug, setActiveSlug] = useState(initialThemeSlug);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [isListOpen, setIsListOpen] = useState(false);
  const [isFrameRemoved, setIsFrameRemoved] = useState(initialFrameRemoved);
  const [iframeLoads, setIframeLoads] = useState(0);

  const activeTheme = useMemo(() => getThemeBySlug(activeSlug), [activeSlug]);

  const previewUrl =
    !hasSwitched && activeTheme.initialDemoUrl
      ? activeTheme.initialDemoUrl
      : activeTheme.demoUrl;

  const removeFrameUrl = `?theme=${encodeURIComponent(activeTheme.slug)}&noframe=1`;

  useEffect(() => {
    try {
      if (window.top !== window.self) {
        document.documentElement.classList.add("inside-iframe");
      }
    } catch {
      document.documentElement.classList.add("inside-iframe");
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("list-open", isListOpen);
    return () => {
      document.body.classList.remove("list-open");
    };
  }, [isListOpen]);

  useEffect(() => {
    document.body.classList.toggle("frame-removed", isFrameRemoved);
    return () => {
      document.body.classList.remove("frame-removed");
    };
  }, [isFrameRemoved]);

  useEffect(() => {
    document.title = `VamTam themes | ${activeTheme.name}`;
  }, [activeTheme.name]);

  useEffect(() => {
    const handleDocumentClick = () => {
      setIsListOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsListOpen(false);
      }
    };

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const nextTheme = getThemeBySlug(params.get("theme"));
      setActiveSlug(nextTheme.slug);
      setHasSwitched(true);
      setIsListOpen(false);
      setIsFrameRemoved(params.get("noframe") === "1");
    };

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleToggleList = useCallback(() => {
    setIsListOpen((prev) => !prev);
    trackEvent("open_theme_list", { current_theme: activeTheme.name });
  }, [activeTheme.name]);

  const handleSelectTheme = useCallback((theme: ThemeItem) => {
    setActiveSlug(theme.slug);
    setHasSwitched(true);
    setIsListOpen(false);

    trackEvent("change_active_theme", { theme_name: theme.name });

    const nextTitle = `VamTam themes | ${theme.name}`;
    document.title = nextTitle;

    if (window.history.pushState) {
      window.history.pushState(
        { slug: theme.slug },
        nextTitle,
        `?theme=${encodeURIComponent(theme.slug)}`
      );
    }
  }, []);

  const handleBuyClick = useCallback(() => {
    const buySource = activeTheme.buyUrl
      ? activeTheme.buyUrl.includes("envato")
        ? "envato"
        : "direct"
      : "none";

    trackEvent("click_buy_button", {
      buy_source: buySource,
      page_loads: iframeLoads,
      storefront: "direct",
    });
  }, [activeTheme.buyUrl, iframeLoads]);

  const handleRemoveFrameClick = useCallback(() => {
    setIsListOpen(false);
    setIsFrameRemoved(true);
    trackEvent("remove_frame_clicked", { theme_name: activeTheme.name });

    if (window.history.pushState) {
      window.history.pushState(
        { slug: activeTheme.slug, noframe: true },
        document.title,
        `?theme=${encodeURIComponent(activeTheme.slug)}&noframe=1`
      );
    }
  }, [activeTheme.name, activeTheme.slug]);

  const handleIframeLoad = useCallback(() => {
    setIframeLoads((count) => count + 1);
  }, []);

  return (
    <>
      <TopBar
        activeTheme={activeTheme}
        isListOpen={isListOpen}
        removeFrameUrl={removeFrameUrl}
        onToggleList={handleToggleList}
        onSelectTheme={handleSelectTheme}
        onBuyClick={handleBuyClick}
        onRemoveFrameClick={handleRemoveFrameClick}
      />

      <ThemePreviewFrame
        previewUrl={previewUrl}
        themeName={activeTheme.name}
        onLoad={handleIframeLoad}
      />
    </>
  );
}
