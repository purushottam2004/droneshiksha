import { Link } from 'react-router-dom'
import type { Course } from '../data/courses'
import { CourseVisual } from './CourseIcon'

export function CourseCard({
  course,
  compact = false,
  showFees = true,
}: {
  course: Course
  /** Tighter visual strip for dense grids */
  compact?: boolean
  showFees?: boolean
}) {
  return (
    <Link
      to={`/solutions/training/${course.slug}`}
      className="group border border-mist transition hover:border-electric/40 hover:shadow-md"
    >
      <CourseVisual
        icon={course.icon}
        image={course.image}
        title={course.title}
        className={compact ? 'aspect-[16/9]' : 'aspect-[16/10]'}
      />
      <div className="p-5">
        <h3 className="font-display text-lg font-bold text-navy md:text-xl">{course.title}</h3>
        <p className="mt-2 text-sm text-muted">{course.summary}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold tracking-wide text-electric uppercase">
          <span>{course.duration}</span>
          {showFees && course.fees ? <span>{course.fees}</span> : null}
        </div>
      </div>
    </Link>
  )
}
