"use client";

import { VAMTAMS_HOME_URL } from "@/data/themes";
import type { ThemeItem } from "@/types/theme";
import { VamTamLogo } from "@/components/icons/VamTamLogo";
import { ActionButtons } from "@/components/layout/ActionButtons";
import { ThemeDropdown } from "@/components/theme-switcher/ThemeDropdown";

interface TopBarProps {
  activeTheme: ThemeItem;
  isListOpen: boolean;
  removeFrameUrl: string;
  onToggleList: () => void;
  onSelectTheme: (theme: ThemeItem) => void;
  onBuyClick: () => void;
  onRemoveFrameClick: () => void;
}

export function TopBar({
  activeTheme,
  isListOpen,
  removeFrameUrl,
  onToggleList,
  onSelectTheme,
  onBuyClick,
  onRemoveFrameClick,
}: TopBarProps) {
  return (
    <div id="top">
      <a
        href={VAMTAMS_HOME_URL}
        title="VamTam"
        target="_blank"
        rel="noopener noreferrer"
        className="brand-link"
      >
        <VamTamLogo id="logo" />
      </a>

      <ThemeDropdown
        activeTheme={activeTheme}
        isOpen={isListOpen}
        onToggle={onToggleList}
        onSelectTheme={onSelectTheme}
      />

      <ActionButtons
        buyUrl={activeTheme.buyUrl}
        removeFrameUrl={removeFrameUrl}
        onBuyClick={onBuyClick}
        onRemoveFrameClick={onRemoveFrameClick}
      />
    </div>
  );
}
