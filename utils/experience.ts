type StoryLike = {
  value?: string
  unit?: string
  before?: string
  after?: string
}

type JobLike = {
  id: string
  stories: readonly StoryLike[]
}

export type JobHighlight = {
  value: string
  label: string
}

export function findJob<T extends JobLike>(jobs: readonly T[], id: string): T | undefined {
  return jobs.find(job => job.id === id)
}

export function nextJob<T extends JobLike>(jobs: readonly T[], id: string): T | undefined {
  const index = jobs.findIndex(job => job.id === id)
  if (index < 0 || jobs.length < 2) {
    return undefined
  }
  return jobs[(index + 1) % jobs.length]
}

export function jobHighlights(job: JobLike, limit = 2): JobHighlight[] {
  const highlights: JobHighlight[] = []
  for (const story of job.stories) {
    if (story.before && story.after) {
      highlights.push({ value: `${story.before} → ${story.after}`, label: '' })
    }
    else if (story.value) {
      highlights.push({ value: story.value, label: story.unit ?? '' })
    }
  }
  return highlights.slice(0, limit)
}

export type BentoSpan = 1 | 2 | 3

/**
 * Column spans for a 3-column bento grid: alternates wide and narrow boxes
 * and stretches the last box so the final row never leaves a gap.
 */
export function bentoSpans(total: number, columns = 3): BentoSpan[] {
  const pattern: BentoSpan[] = [2, 1, 1, 2]
  const spans = Array.from({ length: total }, (_, index) => pattern[index % pattern.length])
  let used = 0
  spans.forEach((span, index) => {
    const isLast = index === spans.length - 1
    if (used + span > columns) {
      used = 0
    }
    if (isLast) {
      spans[index] = (columns - used) as BentoSpan
    }
    used = (used + spans[index]) % columns
  })
  return spans
}
