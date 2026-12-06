import { industries } from '@/data/industries';

export function Industries() {
  return (
    <section className="section industries" aria-labelledby="industries-title">
      <div className="section-heading">
        <h2 id="industries-title">Made for businesses like yours</h2>
        <p>A few ideas of what we can build. Yours does not need to be on the list.</p>
      </div>
      <ul>
        {industries.map(({ icon: Icon, name, idea, color }) => (
          <li key={name}>
            <span className={`badge ${color}`}><Icon size={28} aria-hidden="true" /></span>
            <h3>{name}</h3>
            <p>{idea}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
