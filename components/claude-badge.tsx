/** "Built with Claude" sticker: a hand-cut clay seal with Claude's 12-ray mark. */
export function BuiltWithClaudeBadge({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Built with Claude"
    >
      {/* hand-cut organic polygon seal */}
      <polygon
        points="112,8 158,18 192,50 208,96 202,148 172,188 126,210 74,206 34,176 12,130 16,78 46,36 86,14"
        fill="#D97757"
      />
      {/* Claude 12-ray starburst mark */}
      <g stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" transform="translate(110, 74)">
        <line x1="0" y1="-28" x2="0" y2="28" />
        <line x1="-28" y1="0" x2="28" y2="0" />
        <line x1="-20" y1="-20" x2="20" y2="20" />
        <line x1="-20" y1="20" x2="20" y2="-20" />
        <line x1="-10" y1="-26" x2="10" y2="26" />
        <line x1="-26" y1="10" x2="26" y2="-10" />
      </g>
      <text
        x="110"
        y="134"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="24"
        fontWeight="600"
        letterSpacing="-0.3"
      >
        Built with
      </text>
      <text
        x="110"
        y="162"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="26"
        fontWeight="700"
        letterSpacing="-0.3"
      >
        Claude
      </text>
    </svg>
  );
}
