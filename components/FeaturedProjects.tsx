import Link from 'next/link'
import { featuredProjects } from '@/lib/portfolio'

export default function FeaturedProjects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {featuredProjects.map(project => (
        <article key={project.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold text-teal-800">{project.focus}</p>
          <h2 className="mt-2 text-xl font-bold text-slate-950">{project.title}</h2>
          <p className="mt-3 flex-1 leading-relaxed text-slate-600">{project.description}</p>
          <p className="mt-5 text-sm text-slate-600">{project.stack}</p>
          <Link href={project.href} aria-label={project.action + ' for ' + project.title}
            className="mt-5 w-fit font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950">
            {project.action} <span aria-hidden="true">↗</span>
          </Link>
        </article>
      ))}
    </div>
  )
}
