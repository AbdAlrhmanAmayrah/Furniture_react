declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      src?: string;
      alt?: string;
      ar?: boolean | string;
      "ar-modes"?: string;
      "environment-image"?: string;
      poster?: string;
      "shadow-intensity"?: string | number;
      "camera-controls"?: boolean;
      "touch-action"?: string;
      autoplay?: boolean;
      "auto-rotate"?: boolean;
    };
  }
}
