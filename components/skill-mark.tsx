import Image from "next/image";
import type { SkillIcon } from "@/lib/content";

/** Tool logo: SVG file or lettered badge. */
export function SkillMark({ icon }: { icon: SkillIcon }) {
  switch (icon.kind) {
    case "icon":
      return (
        <Image
          src={`/skills/${icon.file}.svg`}
          width={24}
          height={24}
          alt=""
          className={icon.invert ? "inv" : undefined}
        />
      );
    case "badge":
      return (
        <span
          className={`bd ${icon.small ? "small" : ""}`}
          style={{ "--bc": icon.color, "--b": icon.bg } as React.CSSProperties}
          aria-hidden="true"
        >
          {icon.text}
        </span>
      );
  }
}
