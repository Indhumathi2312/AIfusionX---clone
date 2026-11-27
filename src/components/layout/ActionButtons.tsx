"use client";

import type { MouseEvent } from "react";
import { PROMO_BANNER_URL } from "@/data/themes";

interface ActionButtonsProps {
  buyUrl: string;
  removeFrameUrl: string;
  onBuyClick: () => void;
  onRemoveFrameClick: () => void;
}

export function ActionButtons({
  buyUrl,
  removeFrameUrl,
  onBuyClick,
  onRemoveFrameClick,
}: ActionButtonsProps) {
  const handleRemoveFrameClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onRemoveFrameClick();
  };

  return (
    <div id="action-buttons" className={buyUrl ? "" : "hidden"}>
      <a
        href={removeFrameUrl}
        title="Remove frame"
        id="remove-frame"
        className="sprite"
        aria-label="Remove frame"
        onClick={handleRemoveFrameClick}
      />
      <a
        href={buyUrl || "#"}
        title="Purchase"
        id="purchase"
        className="sprite"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onBuyClick}
      >
        Buy now
      </a>
      <a
        href={PROMO_BANNER_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="banner-promo"
      >
        <span className="deals">Deals up to</span>
        <span className="pct">70%</span>
        <span className="off">
          <span className="o">O</span>FF
        </span>
      </a>
    </div>
  );
}
