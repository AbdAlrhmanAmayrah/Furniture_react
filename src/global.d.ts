import React from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        alt?: string;
        ar?: boolean;
        "ar-modes"?: string;
        "camera-controls"?: boolean;
        "environment-image"?: string;
        "shadow-intensity"?: string | number;
        "auto-rotate"?: boolean;
        "exposure"?: string | number;
        "poster"?: string;

        // الأحداث الرسمية
        onLoad?: (event: Event) => void;
        onError?: (event: Event) => void;
        onClick?: (event: Event) => void;
        onArStatus?: (event: Event) => void;
      };
    }
  }
}

export {};
