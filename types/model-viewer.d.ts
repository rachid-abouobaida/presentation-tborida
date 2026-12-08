import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src: string;
        alt: string;
        "camera-controls"?: string;
        "auto-rotate"?: string;
        "rotation-per-second"?: string;
        "auto-rotate-delay"?: string;
        "camera-orbit"?: string;
        "camera-target"?: string;
        "min-camera-orbit"?: string;
        "max-camera-orbit"?: string;
        "shadow-intensity"?: string;
        exposure?: string;
        "environment-image"?: string;
        "interaction-prompt"?: string;
        "interaction-prompt-threshold"?: string;
        reveal?: string;
        "touch-action"?: string;
        "data-prevent-swipe"?: string;
        "data-position"?: string;
        "data-normal"?: string;
        slot?: string;
        tabindex?: number;
      };
    }
  }
}
