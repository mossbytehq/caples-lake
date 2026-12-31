import { contact, credits } from '../data/resort'

export function Footer() {
  return (
    <footer className="on-dark bg-forest-deep text-snow">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} width="190" height="163" alt="Caples Lake Resort" className="h-32 w-auto" />
          <a className="link mt-4 inline-block" href={contact.site} target="_blank" rel="noreferrer">Visit the official website<span className="sr-only">, opens in a new tab</span></a>
        </div>
        <address className="not-italic">{contact.street}<br />{contact.town}<br /><a className="link mt-3 inline-block" href={contact.phoneHref}>{contact.phone}</a><br /><a className="link break-words" href={`mailto:${contact.email}`}>{contact.email}</a></address>
        <p className="text-[0.98rem]">Independent website redesign concept by MossByte Agency. Not the official Caples Lake Resort website, and not affiliated with or endorsed by the resort. Facts were checked against the official site on December 31, 2026 and may have changed since.</p>
      </div>
      <div id="credits" className="wrap border-t border-snow/25 py-8">
        <h2 className="!text-2xl">Photo credits</h2>
        <p className="mt-2 max-w-[46rem] text-[0.95rem]">All photos are openly licensed and come from Wikimedia Commons. The logo is the property of Caples Lake Resort, shown here only to illustrate this proposal. None of the photos are the resort's own, and none show its buildings. Our edited versions stay under the same license as each original.</p>
        <ul className="mt-4 grid gap-x-10 gap-y-2 text-[0.95rem] md:grid-cols-2">
          {credits.map((c) => (
            <li key={c.file} className="min-w-0 break-words">
              <a className="underline underline-offset-4" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file)}`} target="_blank" rel="noreferrer">{c.title}</a>, {c.author},{' '}
              <a className="underline underline-offset-4" href={c.url} target="_blank" rel="noreferrer license">{c.license}</a> ({c.edit})
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
