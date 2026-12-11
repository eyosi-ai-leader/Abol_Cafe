import { FAQS } from "@/data/page-content";

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap" style={{ maxWidth: 780 }}>
        <p className="eyebrow">Good to know</p>
        <h2>Questions, <em>answered.</em></h2>
        <div className="mt-8">
          {FAQS.map(([question, answer]) => (
            <details key={question} className="group border-b border-espresso/20 py-4">
              <summary className="flex cursor-pointer list-none justify-between font-serif text-lg font-semibold">
                {question}
                <span className="text-terra group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}