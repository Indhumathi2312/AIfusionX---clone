"use client";

interface ThemePreviewFrameProps {
  previewUrl: string;
  themeName: string;
  onLoad: () => void;
}

export function ThemePreviewFrame({
  previewUrl,
  themeName,
  onLoad,
}: ThemePreviewFrameProps) {
  return (
    <iframe
      id="iframe-preview"
      src={previewUrl}
      title={`${themeName} Live Preview`}
      onLoad={onLoad}
    />
  );
}
