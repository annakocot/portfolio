export function Home({ heading, typing = false, roleTyping = false }: { heading: string; typing?: boolean; roleTyping?: boolean }) {
  return (
    <>
      <header className="portfolio-header">
      

        <div>

          <h1>Anna Kocot</h1>
          <p className={`title${roleTyping ? ' is-typing' : ''}`}>Software Engineer</p>

        </div>

      </header>
      {heading && <h2 className={`pick-card-heading${typing ? ' is-typing' : ''}`}>{heading}</h2>}
    </>
  )
}
