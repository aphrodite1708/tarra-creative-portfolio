import { CREATOR_CASE_STUDY, hasCreatorCaseStudy } from '../data/creatorCaseStudy'

export default function CreatorCaseStudy() {
  const c = CREATOR_CASE_STUDY
  if (!hasCreatorCaseStudy(c)) return null
  const figures = c.figures.filter(f => f.value).slice(0, 3)
  return (
    <section className="creator-case" aria-label={c.title || 'Creator case study'}>
      <span className="tile-tape creator-case-tape" aria-hidden="true" />
      {c.title && <h3 className="creator-case-title">{c.title}</h3>}
      {figures.length > 0 && (
        <div className="creator-case-figures">
          {figures.map(f => (
            <div key={f.label} className="creator-case-figure">
              <b>{f.value}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      )}
      {c.timeline && <p className="creator-case-text"><b>The story:</b> {c.timeline}</p>}
      {c.commitment && <p className="creator-case-text"><b>Full-time commitment:</b> {c.commitment}</p>}
    </section>
  )
}
