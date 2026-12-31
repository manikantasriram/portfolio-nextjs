/** A few lines of highlighting for the short Python and TypeScript listings in the case studies. */
const RULES = {
  py: /(#.*$)|(f?"[^"]*")|\b(def|return|if|is|not|None|raise|for|in|from|import|and|or|async|await)\b|\b([A-Z]\w+)\b|\b(\d+)\b/g,
  ts: /(\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|\b(export|function|const|return|if|undefined|null|readonly|new|type)\b|\b([A-Z]\w+)\b|\b(\d+)\b/g,
};
const CLASSES = ["cc", "s", "k", "p", "n"];

/** Splits one line into [text, class] pairs. */
export function highlight(line: string, lang: keyof typeof RULES): [text: string, cls?: string][] {
  const out: [string, string?][] = [];
  let at = 0;
  for (const match of line.matchAll(RULES[lang])) {
    if (match.index > at) out.push([line.slice(at, match.index)]);
    out.push([match[0], CLASSES[match.slice(1).findIndex((group) => group !== undefined)]]);
    at = match.index + match[0].length;
  }
  if (at < line.length) out.push([line.slice(at)]);
  return out;
}
