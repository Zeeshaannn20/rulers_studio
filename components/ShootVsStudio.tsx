// Side by side: what a traditional shoot involves vs how Rulers Studio makes the same film.
// Only claims the site already makes elsewhere (7 day turnaround, two revision rounds, virtual set).
// No prices: pricing is shared after an enquiry.
const ROWS: [string, string, string][] = [
  ["Timeline", "Weeks of pre-production, shoot days and post-production", "Brief to final film in 7 days"],
  ["Locations", "Scouting, permits, travel and set building", "Any place you can describe, built once on a virtual set"],
  ["Cast", "Casting calls, availability and call sheets", "Characters designed once and kept the same in every shot"],
  ["Changes", "A new shot often means going back to set", "The shot is regenerated and re-edited; two revision rounds included"],
  ["Formats", "One master film; extra edits planned separately", "Hero film plus cut downs for every platform you need"],
  ["Costs", "Crew, cast, equipment rent, locations and catering", "No crew, location or equipment costs"],
];

export default function ShootVsStudio({ title = "Traditional shoot or Rulers Studio?", inline = false }: { title?: string; inline?: boolean }) {
  const Heading = inline ? "h3" : "h2";
  return (
    <section className={inline ? "vs vs-inline" : "wrap vs"} aria-labelledby="vs-h">
      <Heading id="vs-h">{title}</Heading>
      <div className="vs-scroll">
        <table className="vs-table">
          <caption className="sr-only">How a traditional ad shoot compares with an AI production at Rulers Studio</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Aspect</span>
              </th>
              <th scope="col">Traditional shoot</th>
              <th scope="col" className="vs-us">
                Rulers Studio
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([k, a, b]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td data-label="Traditional shoot">{a}</td>
                <td data-label="Rulers Studio" className="vs-us">
                  {b}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
