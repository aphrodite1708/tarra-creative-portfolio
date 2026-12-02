// Creator case study shown at the top of the Creator page. Every field starts empty: anything left empty is
// not rendered, and when all of it is empty the whole section is hidden, so nothing is shown or invented.
export interface CreatorCaseStudy {
  title: string
  /** Up to three headline figures, e.g. { label: 'followers at start', value: '12K' } */
  figures: { label: string; value: string }[]
  /** Joined, grew, left: the story in your words. */
  timeline: string
  /** Full-time commitment: lived together, travelled, held the camera. */
  commitment: string
}

export const CREATOR_CASE_STUDY: CreatorCaseStudy = {
  title: '',
  figures: [],
  timeline: '',
  commitment: '',
}

export function hasCreatorCaseStudy(c: CreatorCaseStudy = CREATOR_CASE_STUDY): boolean {
  return !!(c.title || c.timeline || c.commitment || c.figures.some(f => f.value))
}
