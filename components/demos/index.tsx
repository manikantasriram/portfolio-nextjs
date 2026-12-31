import type { DemoId } from "@/content/projects";
import { RaceDemo } from "./race-demo";
import { TilingDemo } from "./tiling-demo";
import { TokenDemo } from "./token-demo";

const demos: Record<DemoId, () => React.ReactNode> = { tiling: TilingDemo, race: RaceDemo, tokens: TokenDemo };

export function Demo({ id }: { id: DemoId }) {
  const Component = demos[id];
  return <Component />;
}
