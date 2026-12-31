/** Small stroke icons, drawn on one 20px grid. All decorative: the text beside them carries the meaning. */
const paths = {
  left: "M12.5 4.5 7 10l5.5 5.5",
  right: "M7.5 4.5 13 10l-5.5 5.5",
  width: "M3 4v12M17 4v12M6 10h8M8 7.5 5.5 10 8 12.5M12 7.5l2.5 2.5-2.5 2.5",
  grid: "M3 5h4v10H3zM9 5h3v10H9zM14 5h3v10h-3z",
  out: "M7 5h8v8M15 5 5 15",
  down: "M10 3.5v9M6 9l4 4 4-4M4 16.5h12",
  menu: "M3 6.5h14M3 13.5h14",
  close: "M5 5l10 10M15 5 5 15",
  play: "M6.5 4.5v11l9-5.5z",
  theme: "M10 3a7 7 0 1 0 0 14zM10 3a7 7 0 0 1 0 14",
} as const;

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill={name === "play" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={paths[name]} />
    </svg>
  );
}
