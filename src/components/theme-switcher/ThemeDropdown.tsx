"use client";

import type { KeyboardEvent, MouseEvent } from "react";
import Image from "next/image";
import { ENVATO_AUTHOR_URL, THEMES } from "@/data/themes";
import type { ThemeItem } from "@/types/theme";
import { ThemeCard } from "@/components/theme-switcher/ThemeCard";

interface ThemeDropdownProps {
  activeTheme: ThemeItem;
  isOpen: boolean;
  onToggle: () => void;
  onSelectTheme: (theme: ThemeItem) => void;
}

export function ThemeDropdown({
  activeTheme,
  isOpen,
  onToggle,
  onSelectTheme,
}: ThemeDropdownProps) {
  const handleTriggerClick = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onToggle();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      onToggle();
    }
  };

  return (
    <>
      <div id="list">
        <div
          id="list-trigger"
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-controls="list-wrapper"
          aria-label={`Select theme, current theme ${activeTheme.name}`}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
        >
          {activeTheme.name}
        </div>
      </div>

      <div
        id="list-wrapper"
        aria-hidden={!isOpen}
        onClick={(event) => event.stopPropagation()}
      >
        <ul>
          {THEMES.map((theme) => (
            <ThemeCard
              key={theme.slug}
              theme={theme}
              isActive={theme.slug === activeTheme.slug}
              onSelect={onSelectTheme}
            />
          ))}
        </ul>
        <div className="pea">
          <a
            href={ENVATO_AUTHOR_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/images/power-elite-author.svg"
              alt="Power Elite Author - VamTam Themes"
              width={147}
              height={22}
              unoptimized
            />
          </a>
        </div>
      </div>
    </>
  );
}
