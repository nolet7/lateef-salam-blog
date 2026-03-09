'use client'

import { useState, useEffect } from 'react'
import type { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

const defaultCertifications = [
  { name: 'Microsoft Azure Administrator (AZ-104)', issuer: 'Microsoft' },
  { name: 'Microsoft Azure Solutions Architect (AZ-305)', issuer: 'Microsoft' },
  { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF' },
  { name: 'Prometheus Certified Associate', issuer: 'Linux Foundation' },
  { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp' },
]

const defaultSkills = [
  { category: 'Cloud Platforms', items: ['Azure', 'AWS', 'GCP'] },
  { category: 'Container Orchestration', items: ['Kubernetes', 'AKS', 'EKS', 'GKE', 'Docker'] },
  { category: 'Infrastructure as Code', items: ['Terraform', 'Pulumi', 'ARM Templates', 'Bicep'] },
  { category: 'CI/CD & GitOps', items: ['Argo CD', 'Flux', 'GitHub Actions', 'Azure DevOps', 'Jenkins'] },
  { category: 'Observability', items: ['Prometheus', 'Grafana', 'Loki', 'Tempo', 'Datadog', 'New Relic'] },
  { category: 'Service Mesh', items: ['Istio', 'Linkerd', 'Consul'] },
  { category: 'Security', items: ['Vault', 'cert-manager', 'OPA', 'Falco', 'Trivy'] },
  { category: 'Languages', items: ['Go', 'Python', 'Bash', 'TypeScript', 'YAML', 'HCL'] },
]

export default function AboutPage() {
  const [sections, setSections] = useState<any[]>([])
  const [certifications, setCertifications] = useState<any[]>(defaultCertifications)
  const [skills, setSkills] = useState<any[]>(defaultSkills)
  const [pageTitle, setPageTitle] = useState('About')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    fetchSettings()
    fetchContent()
  }, [])

  async function fetchSettings() {
    try {
      const response = await fetch('/api/settings')
      if (response.ok) {
        const data = await response.json()
        setPageTitle(data.about_title || 'About')
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }

  async function fetchContent() {
    try {
      const [sectionsRes, certsRes, skillsRes] = await Promise.all([
        supabase.from('about_sections').select('*').order('order_index'),
        supabase.from('certifications').select('*').order('order_index'),
        supabase.from('skills').select('*').order('order_index'),
      ])

      if (sectionsRes.data && sectionsRes.data.length > 0) {
        setSections(sectionsRes.data)
      }
      if (certsRes.data && certsRes.data.length > 0) {
        setCertifications(certsRes.data)
      }
      if (skillsRes.data && skillsRes.data.length > 0) {
        setSkills(skillsRes.data)
      }
    } catch (error) {
      console.error('Error fetching content:', error)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative max-w-3xl">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="text-sm font-medium text-cyan-400">Get to Know Me</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">{pageTitle}</span>
          </h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            Platform Engineer, SRE, and Infrastructure Architect
          </p>
        </div>
      </div>

      <div className="space-y-24">
        {sections.length > 0 ? (
          sections.map((section: any, index: number) => (
            <section key={index} className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-3xl opacity-50"></div>
              <div className="relative bg-slate-800/20 border border-slate-700/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">{section.title}</h2>
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-slate-300 leading-relaxed text-lg">{section.content}</p>
                </div>
              </div>
            </section>
          ))
        ) : (
          <section className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-3xl opacity-50"></div>
            <div className="relative bg-slate-800/20 border border-slate-700/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">Professional Background</h2>
              <div className="prose prose-invert prose-lg max-w-none space-y-6">
                <p className="text-slate-300 leading-relaxed text-lg">
                  I'm a Senior Site Reliability Engineer and Platform Engineer with extensive experience
                  designing and operating enterprise-grade cloud infrastructure at scale. My work focuses on
                  building resilient, automated, and observable systems that enable development teams to ship
                  faster and more reliably.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  Over the past several years, I've architected and deployed production Kubernetes clusters
                  serving millions of users, implemented comprehensive observability stacks, and built
                  platform engineering solutions that reduce operational toil while improving developer experience.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  I'm passionate about infrastructure automation, chaos engineering, and sharing knowledge
                  through technical writing and open-source contributions. My approach combines deep technical
                  expertise with a pragmatic focus on business outcomes and team enablement.
                </p>
              </div>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8">Certifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="card-hover group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative p-8 border border-slate-700/50 rounded-2xl bg-slate-800/30 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-500/20">
                      <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-100 mb-2 leading-tight">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-cyan-400 font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div key={index} className="card-hover group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative p-6 border border-slate-700/50 rounded-2xl bg-slate-800/30 backdrop-blur-sm">
                  <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></span>
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {skillGroup.items.map((skill: string, i: number) => (
                      <li key={i} className="text-slate-300 flex items-center text-sm">
                        <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-3"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-3xl pointer-events-none"></div>
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">Get in Touch</h2>
            <div className="max-w-2xl">
              <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                Interested in discussing platform engineering, SRE best practices, or potential collaboration?
                Feel free to reach out!
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                    placeholder="Let's talk about..."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 resize-none transition-all"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
                >
                  Send Message
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
