import Button from '../ds/Button'

/** Leadership in one statement, and the way to the rest. */
export default function HomeLead() {
  return (
    <section className="section-y hairline-top" aria-labelledby="home-lead-h">
      <div className="container-site grid-site gap-y-8">
        <p className="col-span-4 md:col-span-3 text-overline text-ink-3">Leadership</p>
        <div className="col-span-4 md:col-span-9 flex flex-col gap-10 items-start">
          <h2 id="home-lead-h" className="text-voice-statement text-ink">Craft grows through practice. Leading means choosing what to keep practising.</h2>
          <Button to="/leadership" arrow>Explore my leadership</Button>
        </div>
      </div>
    </section>
  )
}
