import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/content";

/** Recruiter questions with short, complete answers. Native disclosures, the first one open. */
export function Answers() {
  return (
    <div className="answers" data-reveal="">
      {faqs.map((item, i) => (
        <details key={item.question} className="answer" open={i === 0}>
          <summary>
            <h3>{item.question}</h3>
            <ChevronDown className="arch-chev" strokeWidth={2} aria-hidden="true" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
