import { faqs } from '@/data/faq';

export function Faq() {
  return (
    <section className="section faq-section" id="faq">
      <h2>Questions people ask</h2>
      <div className="faq-list">
        {faqs.map(item => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
