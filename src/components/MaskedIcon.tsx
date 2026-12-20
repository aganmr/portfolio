interface MaskedIconProps {
  src: string;
  className?: string;
}

/**
 * Renders a monochrome SVG icon as a CSS mask, painted with the theme's
 * heading color, so the same asset stays visible in both themes.
 */
export default function MaskedIcon({ src, className }: MaskedIconProps) {
  return (
    <span
      className={className ? `icon-mask ${className}` : "icon-mask"}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
      }}
    />
  );
}
