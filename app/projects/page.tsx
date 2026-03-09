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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
          Projects
        </h1>
        <p className="text-lg text-slate-400">
          Enterprise-grade infrastructure projects and platform engineering initiatives
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-slate-800 rounded-lg p-8 bg-slate-800/30 hover:bg-slate-800/50 transition-colors flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-100 flex-1">
                {project.title}
              </h2>
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ml-4 whitespace-nowrap ${
                  project.status === 'Live'
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                }`}
              >
                {project.status}
              </span>
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed flex-grow">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech: string) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 bg-slate-700 text-slate-300 rounded-full"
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
                className="inline-flex items-center text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View on GitHub
              </a>
            ) : (
              <span className="inline-flex items-center text-slate-500 font-medium">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Repository Not Available
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
