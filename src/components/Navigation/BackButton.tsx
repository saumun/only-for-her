// src/components/Navigation/BackButton.tsx
import { memo } from "react";

interface BackButtonProps {
  onClick: () => void;
  label?: string;
}

export const BackButton = memo(function BackButton({
  onClick,
  label = "Back",
}: BackButtonProps) {
  return (
    <button
      type="button"
      className="global-back-btn"
      onClick={onClick}
      aria-label={label}
    >
      ← {label}
    </button>
  );
});