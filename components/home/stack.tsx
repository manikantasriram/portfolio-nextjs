import { Section } from "@/components/section";
import { alsoUsed, stack, stackColumns } from "@/content/profile";

export function Stack() {
  return (
    <Section id="stack" title="What I use, and where I used it" intro="Read across a row to see which work backs it up.">
      <div>
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Technologies by project</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[42%] py-3 pr-4 md:w-[30%]">
                <span className="sr-only">Technology</span>
              </th>
              {stackColumns.map((column) => (
                <th key={column.id} scope="col" className="px-1 py-3 align-bottom text-[0.9375rem] font-[620] max-md:h-32 md:px-2">
                  <span className="whitespace-nowrap max-md:rotate-180 max-md:[writing-mode:vertical-rl]">{column.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          {stack.map((group) => (
            <tbody key={group.group}>
              <tr>
                <th colSpan={stackColumns.length + 1} scope="colgroup" className="title border-t-2 border-ink pt-5 pb-2 text-[1.375rem]">
                  {group.group}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.name} className="border-t border-line transition-colors hover:bg-sunk">
                  <th scope="row" className="py-2.5 pr-4 font-normal">
                    {row.name}
                  </th>
                  {stackColumns.map((column) => (
                    <td key={column.id} className="px-1 py-2.5 md:px-2">
                      {row.used.includes(column.id) && (
                        <>
                          <span aria-hidden="true" className="block h-3.5 w-12 max-w-full rounded-[3px] bg-(--ring)" />
                          <span className="sr-only">Used</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr aria-hidden="true">
                <td className="h-8" />
              </tr>
            </tbody>
          ))}
        </table>
      </div>
      <p className="max-w-[48rem] text-mute">{alsoUsed}</p>
    </Section>
  );
}
