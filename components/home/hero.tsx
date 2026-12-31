import { Desk } from "@/components/desk/desk";
import styles from "@/components/desk/desk.module.css";
import { Window } from "@/components/desk/window";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/portrait";
import { cendyn, lead } from "@/content/profile";
import { site } from "@/content/site";

export function Hero() {
  return (
    <Desk
      columns={[
        {
          id: "intro",
          title: "introduction",
          width: 0.62,
          content: (
            <div className={styles.window}>
              <div className={styles.intro}>
                <div className={styles.introInner}>
                  <h1 className={styles.h1}>
                    <span>{site.firstName}</span> <span>{site.lastName}</span>
                  </h1>
                  <div className={styles.introText}>
                    <p className="title text-title">
                      Frontend and Python <span className="whitespace-nowrap">full-stack</span> developer
                    </p>
                    <p className="max-w-[36rem] text-lede text-mute">{lead}</p>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <a className="btn btn-solid" href="#work">
                        See the work
                      </a>
                      <a className="btn" href={site.resume} download>
                        Resume <Icon name="down" size={18} />
                        <span className="sr-only">(PDF)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: "about",
          title: "portrait and availability",
          width: 0.27,
          content: (
            <>
              <div className={styles.window}>
                <div className={styles.photo}>
                  <Portrait />
                </div>
              </div>
              <Window name="Open to work" size="small" href="#contact" headline="Hyderabad or remote. Can join immediately." />
            </>
          ),
        },
        {
          id: "strider",
          title: "Strider and NexusFlow",
          width: 0.32,
          content: (
            <>
              <Window name="Strider" tone="night" size="large" href="#strider" headline="A scrolling window manager in Rust. This strip borrows its idea.">
                <div className={styles.glyph} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <i key={n} style={{ "--n": n } as React.CSSProperties} />
                  ))}
                </div>
              </Window>
              <Window name="NexusFlow" tone="sky" href="#nexusflow" headline="A multi-tenant SaaS that notices a stolen token.">
                <div className={styles.links} aria-hidden="true">
                  <i>R1</i>
                  <i>R2</i>
                  <i>R3</i>
                </div>
              </Window>
            </>
          ),
        },
        {
          id: "hotel",
          title: "hotel work",
          width: 0.32,
          content: (
            <>
              <Window name="Hotel Rate & Booking Manager" href="#hotel-booking-manager" headline="Two clerks, one last room, one row lock.">
                <div className={styles.rooms} aria-hidden="true">
                  {["201", "202", "203", "204", "301", "302", "303", "304"].map((room) => (
                    <i key={room} data-free={room === "303" || undefined}>
                      {room}
                    </i>
                  ))}
                </div>
              </Window>
              <Window name="Cendyn" tone="night" href="#experience" headline="hotel clients and properties supported, in 3+ years of production UI.">
                <p className={`display ${styles.figure}`}>{cendyn.figures[0].value}</p>
              </Window>
            </>
          ),
        },
        {
          id: "more",
          title: "video and contact",
          width: 0.3,
          content: (
            <>
              <Window name="Video" tone="sky" href="#video" headline="I edit video too. It shows in the motion.">
                <div className={styles.cuts} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </Window>
              <Window name="Contact" size="large" href="#contact" headline="That's the end of the strip. Say hello?">
                <div className={styles.caret} aria-hidden="true" />
              </Window>
            </>
          ),
        },
      ]}
    />
  );
}
