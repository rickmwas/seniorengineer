"use client";

import { useGuide } from "./GuideContext";

type Props = {
  className?: string;
  label?: string;
  prompt?: string;
};

export function AskGuideButton({
  className,
  label = "Ask the guide",
  prompt,
}: Props) {
  const { openGuide } = useGuide();

  return (
    <button
      type="button"
      className={className}
      onClick={() => openGuide(prompt)}
    >
      {label}
    </button>
  );
}
