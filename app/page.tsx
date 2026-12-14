import Link from 'next/link'
import FeaturedProjects from '@/components/FeaturedProjects'
import { githubProfile } from '@/lib/portfolio'

export default function HomePage() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[3fr_2fr] lg:items-end">
          <div>
            <p className="mb-4 font-semibold text-teal-300">Lateef Salam</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Forward Deployed Engineer</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              I build and deploy AI workflows that connect to enterprise systems, from shipment exceptions
              and order-to-cash to customer support. My SRE background helps me design for approvals,
              observability, and reliable operations from the start.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="rounded-lg bg-teal-300 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-200">View projects</Link>
              <a href={githubProfile} className="rounded-lg border border-slate-500 px-5 py-3 font-semibold hover:bg-slate-800">GitHub</a>
            </div>
          </div>
          <aside className="rounded-2xl border border-slate-700 bg-slate-900 p-6 sm:p-8">
            <p className="font-semibold text-teal-300">Shipment Exception Desk</p>
            <p className="mt-4 text-2xl font-semibold">From a shipment discrepancy to an approval decision</p>
            <p className="mt-3 text-slate-300">Google Cloud demo with 30 synthetic shipments and 200 verified revisions.</p>
            <Link href="/projects/shipment-exception-desk" className="mt-5 inline-block font-semibold underline underline-offset-4">Read the case study</Link>
          </aside>
        </div>
      </section>
      <section aria-labelledby="selected-work" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="selected-work" className="mb-6 text-3xl font-bold tracking-tight">Selected projects</h2>
        <FeaturedProjects />
      </section>
    </>
  )
}
