import { enterpriseIndustries, industries } from '@/data/industries';

type Item = (typeof industries)[number];

function List({ items }: { items: Item[] }) {
  return (
    <ul>
      {items.map(({ icon: Icon, name, idea, color }) => (
        <li key={name}>
          <span className={`badge ${color}`}><Icon size={28} aria-hidden="true" /></span>
          <h3>{name}</h3>
          <p>{idea}</p>
        </li>
      ))}
    </ul>
  );
}

export function Industries() {
  return (
    <section className="section industries" aria-labelledby="industries-title">
      <div className="section-heading">
        <h2 id="industries-title">Made for businesses like yours</h2>
        <p>A few ideas of what we can build. Yours does not need to be on the list.</p>
      </div>
      <h3 className="subheading">Local and small businesses</h3>
      <List items={industries} />
      <h3 className="subheading">Enterprise and regulated industries</h3>
      <List items={enterpriseIndustries} />
    </section>
  );
}
