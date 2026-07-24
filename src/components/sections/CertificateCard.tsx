'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Award, Calendar, Building2 } from 'lucide-react'

type Props = {
  id: number
  title: string
  organization: string
  issue_date: string | null
  pdf_url: string
  index: number
}

export default function CertificateCard({
  id,
  title,
  organization,
  issue_date,
  pdf_url,
  index,
}: Props) {
  const [modalOpen, setModalOpen] = useState(false)
  const [previewLoaded, setPreviewLoaded] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Org color accent mapping
  const orgColor: Record<string, string> = {
    'AWS Training & Certification': '#FF9900',
    'Infosys Springboard': '#007CC3',
    Intrainz: '#7C3AED',
  }
  const accent = orgColor[organization] ?? '#ffffff'

  // Close on escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      {/* FULL-SCREEN PDF MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            {/* Close button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center z-10"
            >
              <X size={18} className="text-white" />
            </button>

            {/* Title bar */}
            <div className="absolute top-5 left-0 right-0 flex justify-center pointer-events-none">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-5 py-2 flex items-center gap-2">
                <Award size={14} style={{ color: accent }} />
                <span className="text-[13px] text-white/80 font-medium">{title}</span>
              </div>
            </div>

            {/* PDF iframe */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full pt-16 pb-4 px-4 md:px-10"
            >
              <iframe
                ref={iframeRef}
                src={`${pdf_url}#toolbar=0&navpanes=0&scrollbar=1`}
                className="w-full h-full rounded-2xl border border-white/10"
                title={title}
                onLoad={() => setPreviewLoaded(true)}
              />
            </motion.div>

            {/* Open in new tab */}
            <a
              href={pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 right-5 flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-[12px] text-white/70 hover:text-white transition-all backdrop-blur-md"
            >
              <ExternalLink size={13} />
              Open in new tab
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CERTIFICATE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: index * 0.08 }}
        whileHover={{ y: -5, scale: 1.01 }}
        className="group relative rounded-[28px] overflow-hidden cursor-pointer"
        onClick={() => setModalOpen(true)}
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 4px 32px rgba(0,0,0,0.3)',
        }}
      >
        {/* Gradient border accent on top */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
          }}
        />

        {/* PDF PREVIEW AREA */}
        <div className="relative w-full h-48 overflow-hidden bg-white/[0.03] border-b border-white/10">
          {/* Iframe thumbnail - clipped to show first page */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <iframe
              src={`${pdf_url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=55`}
              className="w-full h-[600px] origin-top-left"
              style={{ transform: 'scale(0.55)', transformOrigin: 'top left', width: '182%', pointerEvents: 'none' }}
              title={`${title} preview`}
              loading="lazy"
            />
          </div>

          {/* Overlay gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Award badge */}
          <div
            className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${accent}22`, border: `1px solid ${accent}44` }}
          >
            <Award size={16} style={{ color: accent }} />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-white/[0.03] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
            <div
              className="px-4 py-2 rounded-full text-[12px] font-medium backdrop-blur-md border"
              style={{
                background: `${accent}22`,
                borderColor: `${accent}55`,
                color: accent,
              }}
            >
              View Certificate
            </div>
          </div>
        </div>

        {/* CARD BODY */}
        <div className="p-5">
          <h3 className="text-[15px] font-semibold text-white/90 leading-snug mb-3 line-clamp-2">
            {title}
          </h3>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-[12px] text-white/50">
              <Building2 size={12} style={{ color: accent }} className="shrink-0" />
              <span>{organization}</span>
            </div>
            {issue_date && (
              <div className="flex items-center gap-2 text-[12px] text-white/40 font-mono">
                <Calendar size={12} className="text-white/30 shrink-0" />
                <span>{issue_date}</span>
              </div>
            )}
          </div>

          {/* View button */}
          <button
            className="w-full py-2.5 rounded-xl text-[12px] font-medium transition-all duration-300 border"
            style={{
              background: `${accent}15`,
              borderColor: `${accent}30`,
              color: accent,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${accent}28`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `${accent}15`
            }}
          >
            View Certificate
          </button>
        </div>
      </motion.div>
    </>
  )
}
