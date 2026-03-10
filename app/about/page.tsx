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
      <div className="mb-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-6 text-black">
            Lateef Salam
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Senior SRE & Platform Engineer
          </p>
          <div className="flex items-center gap-2 mt-6 text-xs text-gray-600">
            <span className="px-3 py-1.5 bg-gray-100 border border-gray-200" style={{ borderRadius: '4px' }}>AZ-104</span>
            <span className="px-3 py-1.5 bg-gray-100 border border-gray-200" style={{ borderRadius: '4px' }}>AZ-305</span>
            <span className="px-3 py-1.5 bg-gray-100 border border-gray-200" style={{ borderRadius: '4px' }}>CKA</span>
            <span className="px-3 py-1.5 bg-gray-100 border border-gray-200" style={{ borderRadius: '4px' }}>Terraform</span>
          </div>
        </div>
      </div>

      <div className="space-y-24">
        {sections.length > 0 ? (
          sections.map((section: any, index: number) => (
            <section key={index}>
              <div className="bg-white border border-gray-200 p-8 md:p-12" style={{ borderRadius: '6px' }}>
                <h2 className="text-2xl font-bold text-black mb-6">{section.title}</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed text-base">{section.content}</p>
                </div>
              </div>
            </section>
          ))
        ) : (
          <section>
            <div className="bg-white border border-gray-200 p-8 md:p-12" style={{ borderRadius: '6px' }}>
              <h2 className="text-2xl font-bold text-black mb-6">Professional Background</h2>
              <div className="prose max-w-none space-y-6">
                <p className="text-gray-600 leading-relaxed text-base">
                  Senior Site Reliability Engineer and Platform Engineer with extensive experience
                  designing and operating enterprise-grade cloud infrastructure at scale across Azure and Kubernetes.
                  I focus on building resilient, automated, and observable systems that enable development teams to
                  ship faster and more reliably.
                </p>
                <p className="text-gray-600 leading-relaxed text-base">
                  Over the past several years, I've architected and deployed production Kubernetes clusters
                  serving millions of users, implemented comprehensive observability stacks, and built
                  platform engineering solutions that reduce operational toil while improving developer experience.
                </p>
                <p className="text-gray-600 leading-relaxed text-base">
                  I'm passionate about infrastructure automation, chaos engineering, and sharing knowledge
                  through technical writing and open-source contributions. My approach combines deep technical
                  expertise with a pragmatic focus on business outcomes and team enablement.
                </p>
              </div>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-3xl font-bold text-black mb-8">Certifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group"
              >
                <div className="p-6 border border-gray-200 hover:border-black bg-white transition-colors" style={{ borderRadius: '6px' }}>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-100 flex items-center justify-center" style={{ borderRadius: '6px' }}>
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-black mb-2 leading-tight">
                        {cert.name}
                      </h3>
                      <p className="text-sm text-gray-600 font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-black mb-8">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div key={index} className="group">
                <div className="p-6 border border-gray-200 hover:border-black bg-white transition-colors" style={{ borderRadius: '6px' }}>
                  <h3 className="text-base font-bold text-black mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {skillGroup.items.map((skill: string, i: number) => (
                      <li key={i} className="text-gray-600 flex items-center text-sm">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mr-3"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">Get in Touch</h2>
            <div className="max-w-2xl">
              <p className="text-gray-600 mb-10 text-base leading-relaxed">
                Interested in discussing platform engineering, SRE best practices, or potential collaboration?
                Feel free to reach out!
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-black mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                      style={{ borderRadius: '6px' }}
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                      style={{ borderRadius: '6px' }}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-black mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all"
                    style={{ borderRadius: '6px' }}
                    placeholder="Let's talk about..."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-black mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white border border-gray-200 text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-black resize-none transition-all"
                    style={{ borderRadius: '6px' }}
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center px-6 py-3 bg-black hover:bg-gray-800 text-white font-semibold transition-all"
                  style={{ borderRadius: '6px' }}
                >
                  Send Message
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
