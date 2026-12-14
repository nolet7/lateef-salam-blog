import type { Metadata } from 'next'
import Link from 'next/link'
import { githubProfile } from '@/lib/portfolio'

export const metadata: Metadata = {
  title: 'Shipment Exception Desk | Lateef Salam',
  description: 'Forward deployed engineering case study covering freight exceptions, shipment revisions, approval workflows, and Google Cloud deployment.',
}

const repository = githubProfile + '/lsk-shippment-exception-desk'

const workflow = [
  ['Ingest', 'Generate synthetic shipments and write revisions to the legacy service.'],
  ['Review', 'Inspect mismatches such as freight disputes, weight corrections, and missing tickets.'],
  ['Approve', 'Route the proposed correction through the approval workflow.'],
  ['Verify', 'Check the stored revision history against the generated workload.'],
]

export default function ShipmentExceptionDeskPage() {
  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <Link href="/projects" className="font-semibold text-teal-800 underline underline-offset-4">All projects</Link>
      <header className="mt-7 max-w-3xl">
        <p className="font-semibold text-teal-800">Forward Deployed Engineering case study</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">Shipment Exception Desk</h1>
        <p className="mt-5 text-xl leading-relaxed text-slate-600">
          A Google Cloud capstone that gives operations reviewers a way to investigate shipment discrepancies and approve corrections.
        </p>
      </header>

      <section className="mt-10 max-w-3xl space-y-3 leading-relaxed text-slate-700">
        <h2 className="text-2xl font-bold text-slate-950">Business problem and my contribution</h2>
        <p>Shipment records can change after intake. An operations reviewer needs to see what changed, why the discrepancy matters, and who approved the proposed correction.</p>
        <p>I deployed the legacy workflow on Google Cloud, generated repeatable exception scenarios, and built a proof of concept that brought discrepancy review and approval into the same workflow.</p>
      </section>

      <figure className="mt-10 rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
        <figcaption className="mb-5 text-2xl font-bold">Shipment review workflow</figcaption>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map(([step, description], index) => (
            <li key={step} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
              <p className="font-semibold text-teal-300">{index + 1}. {step}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </li>
          ))}
        </ol>
      </figure>

      <section className="mt-10 max-w-3xl space-y-3 leading-relaxed text-slate-700">
        <h2 className="text-2xl font-bold text-slate-950">What I verified</h2>
        <p>The SHIFT01 demo batch used 30 synthetic shipments and verified 200 stored revisions. It covered clean records, freight disputes, weight corrections, commercial mismatches, missing tickets, and combined weight and freight discrepancies.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold text-teal-800 underline underline-offset-4">
          <a href={repository + '/tree/deploy/gcloud-legacy'}>Legacy deployment source</a>
          <a href={repository + '/tree/poc'}>Proof-of-concept source</a>
        </div>
      </section>
    </article>
  )
}
