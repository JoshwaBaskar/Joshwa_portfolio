'use client'

import { useEffect, useState } from 'react'
import { projectsData, certificatesData, techStackData } from '@/lib/portfolioData'
import type { CertificateEntry } from '@/lib/portfolioData'

export type Project = {
  id: string
  title: string
  description: string
  live_url: string | null
  github_url: string | null
  technologies: string[]
  key_features: string[]
  image_url: string | null
  image_urls: string[]
  created_at: string
  updated_at: string
}

export type Certificate = CertificateEntry

export type TechStackCategory = {
  category: string
  technologies: {
    name: string
    logo_url: string | null
  }[]
}

export default function usePortfolio() {
  const [projects, setProjects] = useState<Project[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [techStacks, setTechStacks] = useState<TechStackCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setProjects(projectsData)
      setCertificates(certificatesData)
      setTechStacks(techStackData)
      setLoading(false)
    }, 0)
  }, [])

  return {
    projects,
    certificates,
    techStacks,
    loading,
  }
}