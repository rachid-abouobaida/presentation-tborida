type MoroccanStarProps = {
  className?: string;
  /** Couleur du trait / remplissage (par défaut : currentColor). */
  color?: string;
  filled?: boolean;
  strokeWidth?: number;
};

/**
 * Étoile à huit branches (« khatam ») — motif emblématique du zellige
 * et des arts décoratifs marocains. Formée de deux carrés superposés.
 */
export default function MoroccanStar({
  className = "",
  color = "currentColor",
  filled = false,
  strokeWidth = 2,
}: MoroccanStarProps) {
  const fill = filled ? color : "none";
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
        <rect x="20" y="20" width="60" height="60" />
        <rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)" />
      </g>
      {!filled && (
        <circle cx="50" cy="50" r="9" fill="none" stroke={color} strokeWidth={strokeWidth} />
      )}
    </svg>
  );
}
