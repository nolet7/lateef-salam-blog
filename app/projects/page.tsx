'use client'

import type { Metadata } from 'next'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

const defaultProjects = [
  {
    title: 'Self-Healing Infrastructure with AI-Driven Remediation',
    description: 'Automated incident response system leveraging machine learning to detect anomalies and trigger remediation workflows across Kubernetes clusters.',
    tech: ['Kubernetes', 'Python', 'Prometheus', 'TensorFlow', 'Argo Workflows'],
    status: 'In Progress',
    github: '#',
  },
  {
    title: 'Enterprise Terraform Governance Platform',
    description: 'Centralized governance framework for Terraform with policy-as-code enforcement, cost controls, and compliance scanning across multi-cloud environments.',
    tech: ['Terraform', 'OPA', 'Atlantis', 'Go', 'PostgreSQL'],
    status: 'Live',
    github: '#',
  },
  {
    title: 'Zero-Trust Service Mesh with mTLS',
    description: 'Production-grade service mesh implementation with mutual TLS, fine-grained access controls, and comprehensive threat modeling.',
    tech: ['Istio', 'Kubernetes', 'cert-manager', 'Vault', 'SPIFFE/SPIRE'],
    status: 'Live',
    github: '#',
  },
  {
    title: 'DORA Metrics & Engineering Intelligence Platform',
    description: 'Real-time engineering effectiveness dashboard tracking deployment frequency, lead time, change failure rate, and MTTR with actionable insights.',
    tech: ['Grafana', 'Prometheus', 'GitHub API', 'BigQuery', 'Python'],
    status: 'Live',
    github: '#',
  },
  {
    title: 'Multi-Region Active-Active Architecture',
    description: 'Globally distributed AKS deployment with active-active failover, data replication, and sub-100ms latency across regions.',
    tech: ['AKS', 'Azure Front Door', 'Cosmos DB', 'Terraform', 'GitOps'],
    status: 'In Progress',
    github: '#',
  },
  {
    title: 'AI/LLM Inference Infrastructure on Kubernetes',
    description: 'Cost-optimized GPU cluster for running large language models with autoscaling, model versioning, and comprehensive observability.',
    tech: ['Kubernetes', 'NVIDIA GPU Operator', 'KServe', 'Ray', 'Prometheus'],
    status: 'In Progress',
    github: '#',
  },
]

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>(defaultProjects)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('order_index')

      if (data && data.length > 0) {
        setProjects(data)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Projects
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
            Enterprise-grade infrastructure projects and platform engineering initiatives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 rounded-l-lg"></div>

              <div className="p-7 flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 flex-1 leading-tight pr-4">
                    {project.title}
                  </h2>
                  <span
                    className={`px-3 py-1.5 text-xs font-bold rounded-full whitespace-nowrap flex-shrink-0 ${
                      project.status === 'Live'
                        ? 'bg-green-500 text-white'
                        : 'bg-orange-500 text-white'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed flex-grow" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech: string) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.github && project.github !== '#' ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-bold transition-colors text-sm"
                  >
                    View on GitHub
                    <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <span className="inline-flex items-center text-gray-400 font-medium text-sm">
                    Repository Not Available
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
