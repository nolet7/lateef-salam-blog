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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
          {pageTitle}
        </h1>
        <p className="text-lg text-slate-400">
          Platform Engineer, SRE, and Infrastructure Architect
        </p>
      </div>

      <div className="space-y-16">
        {sections.length > 0 ? (
          sections.map((section: any, index: number) => (
            <section key={index}>
              <h2 className="text-3xl font-bold text-slate-100 mb-6">{section.title}</h2>
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-slate-300 leading-relaxed">{section.content}</p>
              </div>
            </section>
          ))
        ) : (
          <section>
            <h2 className="text-3xl font-bold text-slate-100 mb-6">Professional Background</h2>
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-slate-300 leading-relaxed mb-4">
                I'm a Senior Site Reliability Engineer and Platform Engineer with extensive experience
                designing and operating enterprise-grade cloud infrastructure at scale. My work focuses on
                building resilient, automated, and observable systems that enable development teams to ship
                faster and more reliably.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Over the past several years, I've architected and deployed production Kubernetes clusters
                serving millions of users, implemented comprehensive observability stacks, and built
                platform engineering solutions that reduce operational toil while improving developer experience.
              </p>
              <p className="text-slate-300 leading-relaxed">
                I'm passionate about infrastructure automation, chaos engineering, and sharing knowledge
                through technical writing and open-source contributions. My approach combines deep technical
                expertise with a pragmatic focus on business outcomes and team enablement.
              </p>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-3xl font-bold text-slate-100 mb-6">Certifications</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="border border-slate-800 rounded-lg p-6 bg-slate-800/30"
              >
                <h3 className="text-lg font-semibold text-slate-100 mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-slate-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-slate-100 mb-6">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold text-primary-400 mb-3">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill: string, i: number) => (
                    <li key={i} className="text-slate-300 flex items-center">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-800 pt-16">
          <h2 className="text-3xl font-bold text-slate-100 mb-6">Get in Touch</h2>
          <div className="max-w-2xl">
            <p className="text-slate-300 mb-8">
              Interested in discussing platform engineering, SRE best practices, or potential collaboration?
              Feel free to reach out!
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}
