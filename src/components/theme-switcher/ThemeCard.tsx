"use client";

import type { CSSProperties, MouseEvent } from "react";
import Image from "next/image";
import type { ThemeItem } from "@/types/theme";

interface ThemeCardProps {
  theme: ThemeItem;
  isActive: boolean;
  onSelect: (theme: ThemeItem) => void;
}

export function ThemeCard({ theme, isActive, onSelect }: ThemeCardProps) {
  const cardStyle = {
    "--invert-link": theme.invertColors.link,
    "--invert-h5": theme.invertColors.heading,
    "--invert-subtitle": theme.invertColors.subtitle,
    backgroundColor: theme.backgroundColor,
  } as CSSProperties;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (isActive) {
      return;
    }
    onSelect(theme);
  };

  return (
    <li>
      <a
        href={`?theme=${theme.slug}`}
        className={isActive ? "active" : undefined}
        style={cardStyle}
        data-subtitle={theme.subtitle}
        onClick={handleClick}
      >
        <Image
          src={theme.image}
          alt={theme.name}
          width={780}
          height={452}
          unoptimized
          priority={isActive}
        />
        <div className="text-info">
          <h5>{theme.name}</h5>
          <span className="tags">
            {theme.tags.map((tag, index) => (
              <span key={`${theme.slug}-tag-${index}`}>
                {index > 0 ? ` ${tag}` : tag}
              </span>
            ))}
          </span>
        </div>
      </a>
    </li>
  );
}
