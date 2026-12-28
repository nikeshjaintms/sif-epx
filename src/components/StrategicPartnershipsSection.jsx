import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Building2,
  Layers,
  Factory,
  Route,
  Waves,
  Mountain,
  ShieldCheck,
  Boxes,
  Wind,
  Zap,
  Droplets,
  Pipette,
  Flame,
  Workflow,
  MapPin,
  Maximize2,
  ArrowRight,
  CheckCircle2,
  Award,
  X,
  ChevronRight,
  FileText,
  HardHat,
  Image as ImageIcon,
  Wrench,
  Sparkles,
  Globe,
  Mail,
} from 'lucide-react'
import {
  partnershipSectionMeta,
  civilCapabilities,
  mepCapabilities,
  strategicPartners,
  vbsProjects,
  balajeeProjects,
} from '../data/strategicPartnershipsData'

const iconMap = {
  Building2,
  Layers,
  Factory,
  Route,
  Waves,
  Mountain,
  ShieldCheck,
  Boxes,
  Wind,
  Zap,
  Droplets,
  Pipette,
  Flame,
  Workflow,
}

const disciplineBadgeStyles = {
  Civil: 'bg-sky-50 text-[#031A5D] border-sky-200',
  MEP: 'bg-indigo-50 text-[#1E3AAE] border-indigo-200',
  'Civil & MEP': 'bg-emerald-50 text-emerald-800 border-emerald-200',
}

export function StrategicPartnershipsSection({
  id = 'strategic-partnerships',
  className = '',
}) {
  const [activePartnerId, setActivePartnerId] = useState('vbs-group')
  const [activeDiscipline, setActiveDiscipline] = useState('All')
  const [activeCapabilityTab, setActiveCapabilityTab] = useState('civil')
  const [showAllVbsProjects, setShowAllVbsProjects] = useState(false)
  const [showAllBalajeeProjects, setShowAllBalajeeProjects] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0)

  const featuredVbsCount = useMemo(
    () => vbsProjects.filter((p) => p.featured).length,
    [],
  )
  const additionalVbsCount = useMemo(
    () => vbsProjects.filter((p) => !p.featured).length,
    [],
  )
  const featuredBalajeeCount = useMemo(
    () => balajeeProjects.filter((p) => p.featured).length,
    [],
  )
  const additionalBalajeeCount = useMemo(
    () => balajeeProjects.filter((p) => !p.featured).length,
    [],
  )

  const filteredVbsProjects = useMemo(() => {
    const base = showAllVbsProjects
      ? vbsProjects
      : vbsProjects.filter((p) => p.featured)
    if (activeDiscipline === 'All') return base
    return base.filter((p) => p.category === activeDiscipline)
  }, [activeDiscipline, showAllVbsProjects])

  const filteredBalajeeProjects = useMemo(() => {
    const base = showAllBalajeeProjects
      ? balajeeProjects
      : balajeeProjects.filter((p) => p.featured)
    if (activeDiscipline === 'All') return base
    return base.filter((p) => p.category === activeDiscipline)
  }, [activeDiscipline, showAllBalajeeProjects])

  const disciplineCounts = useMemo(() => {
    const source =
      activePartnerId === 'vbs-group'
        ? showAllVbsProjects
          ? vbsProjects
          : vbsProjects.filter((p) => p.featured)
        : showAllBalajeeProjects
          ? balajeeProjects
          : balajeeProjects.filter((p) => p.featured)
    return {
      All: source.length,
      Civil: source.filter((item) => item.category === 'Civil').length,
      MEP: source.filter((item) => item.category === 'MEP').length,
      'Civil & MEP': source.filter((item) => item.category === 'Civil & MEP')
        .length,
    }
  }, [activePartnerId, showAllVbsProjects, showAllBalajeeProjects])

  // Keyboard & body scroll management for the project detail modal
  useEffect(() => {
    if (!selectedProject) return
    setActiveGalleryIdx(0)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  const handleExplorePartner = (partnerId) => {
    setActivePartnerId(partnerId)
    setActiveDiscipline('All')
    const el = document.getElementById(`${id}-portfolio`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const activeGallery = selectedProject?.gallery?.length
    ? selectedProject.gallery
    : selectedProject
      ? [{ src: selectedProject.image, caption: selectedProject.title }]
      : []

  return (
    <section
      id={id}
      className={`relative py-20 sm:py-28 bg-gradient-to-b from-[#F0F9FF] via-white to-[#E0F2FE]/60 border-t border-b border-sky-200 overflow-x-clip ${className}`}
    >
      {/* Subtle Blueprint Texture & Soft Ambient Glows */}
      <div className="absolute inset-0 bg-dot-matrix opacity-30 pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[460px] h-[460px] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-[420px] h-[420px] bg-[radial-gradient(circle_at_center,rgba(3,26,93,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* ================================================================= */}
        {/* 1. SECTION HEADER                                                 */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3"
        >
          <p className="font-mono text-[11px] sm:text-xs tracking-widest text-[#001B79] uppercase font-bold px-3.5 py-1.5 rounded-full bg-sky-100 border border-sky-200 w-max mx-auto">
            {partnershipSectionMeta.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#001B79] tracking-tight leading-tight">
            {partnershipSectionMeta.title}
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#0284C7]">
            &ldquo;{partnershipSectionMeta.subtitle}&rdquo;
          </p>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            {partnershipSectionMeta.description}
          </p>
        </motion.div>

        {/* ================================================================= */}
        {/* 2. STRATEGIC PARTNER CARDS (BALAJEE GROUP & VBS GROUP SEPARATE)   */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16 sm:mb-20">
          {strategicPartners.map((partner, idx) => {
            const isSelected = activePartnerId === partner.id
            return (
              <motion.article
                key={partner.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative rounded-3xl bg-white border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#0284C7] shadow-xl shadow-sky-900/10 ring-1 ring-[#0284C7]/25'
                    : 'border-sky-200/90 shadow-sm hover:border-[#0284C7]/70 hover:shadow-xl'
                }`}
              >
                {/* Top Navy-Cyan Accent Strip */}
                <div
                  className={`h-1.5 w-full ${
                    idx === 0
                      ? 'bg-gradient-to-r from-[#031A5D] via-[#1E3AAE] to-[#0284C7]'
                      : 'bg-gradient-to-r from-[#0284C7] via-[#031A5D] to-[#1E3AAE]'
                  }`}
                />

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    {/* Partner Identity Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="h-16 w-28 sm:h-18 sm:w-32 rounded-2xl bg-white border border-slate-200/90 shadow-xs p-2.5 flex items-center justify-center shrink-0">
                          <img
                            src={partner.logo}
                            alt={`${partner.name} logo`}
                            className="max-h-full max-w-full object-contain"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284C7] mb-1">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span className="truncate">
                              Strategic Business Partner
                            </span>
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black text-[#001B79] tracking-tight leading-snug">
                            {partner.name}
                          </h3>
                          <p className="text-xs font-medium text-slate-500 mt-0.5 leading-snug">
                            {partner.legalName}
                          </p>
                        </div>
                      </div>

                      <span className="self-start inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-sky-50 text-[#031A5D] border border-sky-200 shrink-0">
                        <MapPin className="w-3 h-3 text-[#0284C7]" />
                        {partner.headquarters.split(',')[0]}
                      </span>
                    </div>

                    {/* Collaboration Role & Summary */}
                    <div className="rounded-2xl bg-gradient-to-br from-sky-50/70 to-white border border-sky-100 p-4 space-y-2">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#031A5D]">
                        {partner.role}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {partner.summary}
                      </p>
                    </div>

                    {/* Key Verified Credentials */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {partner.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Preview Strip: Real PDF Photos for VBS, Ready Slot for Balajee */}
                    {partner.previewImages && partner.previewImages.length > 0 ? (
                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        {partner.previewImages.map((imgSrc, imgIdx) => (
                          <div
                            key={imgSrc}
                            className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 bg-slate-100"
                          >
                            <img
                              src={imgSrc}
                              alt={`${partner.name} project preview ${imgIdx + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/40 p-4 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-white border border-sky-200 flex items-center justify-center text-[#0284C7] shrink-0">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#001B79]">
                            Project Showcase Ready for Content Insertion
                          </p>
                          <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                            Dedicated Civil &amp; MEP project gallery reserved for
                            Balajee Group verified photographs and case studies.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Focus Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {partner.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                      Est. {partner.established} · {partner.collaborationFocus}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleExplorePartner(partner.id)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#031A5D] hover:bg-[#1E3AAE] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer min-h-[42px] shadow-sm"
                    >
                      <span>{partner.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* ================================================================= */}
        {/* 3. CIVIL & MEP WORK PORTFOLIO CAPABILITIES (SEPARATE CATEGORIES)  */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-white border border-sky-200 p-6 sm:p-8 lg:p-10 shadow-lg shadow-sky-900/5 mb-16 sm:mb-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sky-100 mb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                COMBINED EXECUTION SPECTRUM
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#001B79] tracking-tight">
                Civil &amp; MEP Work Portfolio Capabilities
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Separate Civil Engineering and MEP Engineering capabilities delivered collaboratively across industrial, commercial, and aviation infrastructure.
              </p>
            </div>

            {/* Category Toggle Tabs */}
            <div
              role="tablist"
              aria-label="Engineering Capability Category"
              className="inline-flex p-1.5 rounded-2xl bg-sky-50 border border-sky-200 self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCapabilityTab === 'civil'}
                onClick={() => setActiveCapabilityTab('civil')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[40px] ${
                  activeCapabilityTab === 'civil'
                    ? 'bg-[#031A5D] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#031A5D]'
                }`}
              >
                <HardHat className="w-3.5 h-3.5" />
                <span>Civil Engineering ({civilCapabilities.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCapabilityTab === 'mep'}
                onClick={() => setActiveCapabilityTab('mep')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer min-h-[40px] ${
                  activeCapabilityTab === 'mep'
                    ? 'bg-[#1E3AAE] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#1E3AAE]'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>MEP Engineering ({mepCapabilities.length})</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeCapabilityTab === 'civil' ? (
              <motion.div
                key="civil-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
              >
                {civilCapabilities.map((cap, idx) => {
                  const Icon = iconMap[cap.icon] || Building2
                  return (
                    <div
                      key={cap.id}
                      className="group rounded-2xl border border-slate-200/90 bg-gradient-to-br from-sky-50/40 via-white to-white p-5 hover:border-[#0284C7] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-[#031A5D] text-white flex items-center justify-center shadow-xs group-hover:bg-[#0284C7] transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                            CIV-0{idx + 1}
                          </span>
                        </div>
                        <h4 className="text-sm font-black text-[#001B79] leading-snug">
                          {cap.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            ) : (
              <motion.div
                key="mep-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
              >
                {mepCapabilities.map((cap, idx) => {
                  const Icon = iconMap[cap.icon] || Wrench
                  return (
                    <div
                      key={cap.id}
                      className="group rounded-2xl border border-slate-200/90 bg-gradient-to-br from-indigo-50/40 via-white to-white p-5 hover:border-[#1E3AAE] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-[#1E3AAE] text-white flex items-center justify-center shadow-xs group-hover:bg-[#031A5D] transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[10px] font-bold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded-full">
                            MEP-0{idx + 1}
                          </span>
                        </div>
                        <h4 className="text-sm font-black text-[#001B79] leading-snug">
                          {cap.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ================================================================= */}
        {/* 4. INTERACTIVE PARTNER PROJECT PORTFOLIO                          */}
        {/* ================================================================= */}
        <div id={`${id}-portfolio`} className="scroll-mt-24 space-y-8">
          {/* Toolbar: Partner Switcher + Discipline Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-sky-200">
            <div className="space-y-3">
              <span className="inline-block font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                PARTNER-WISE PROJECT PORTFOLIO
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#001B79] tracking-tight">
                {activePartnerId === 'vbs-group'
                  ? 'VBS Group – Executed & Ongoing Projects'
                  : 'Balajee Group – Collaboration Portfolio'}
              </h3>

              {/* Partner Switcher */}
              <div className="inline-flex flex-wrap gap-2 pt-1">
                {strategicPartners.map((partner) => {
                  const active = activePartnerId === partner.id
                  return (
                    <button
                      key={partner.id}
                      type="button"
                      onClick={() => {
                        setActivePartnerId(partner.id)
                        setActiveDiscipline('All')
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer min-h-[40px] ${
                        active
                          ? 'bg-[#031A5D] text-white border-[#031A5D] shadow-sm'
                          : 'bg-white text-slate-700 border-sky-200 hover:border-[#0284C7] hover:text-[#031A5D]'
                      }`}
                    >
                      <span>{partner.name}</span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-sky-50 text-[#0284C7]'
                        }`}
                      >
                        {partner.id === 'vbs-group'
                          ? vbsProjects.length
                          : balajeeProjects.length}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Civil / MEP Discipline Filter */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Civil', 'MEP', 'Civil & MEP'].map((cat) => {
                const active = activeDiscipline === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveDiscipline(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer min-h-[38px] ${
                      active
                        ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-[#031A5D]'
                    }`}
                  >
                    {cat === 'All' ? 'All Works' : `${cat} Works`}
                    <span className="ml-1.5 font-mono text-[10px] opacity-80">
                      ({disciplineCounts[cat] ?? 0})
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Partner View: VBS Group */}
          <AnimatePresence mode="wait">
            {activePartnerId === 'vbs-group' ? (
              <motion.div
                key="vbs-portfolio"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* VBS Verified Credentials Strip */}
                <div className="rounded-2xl bg-gradient-to-r from-[#031A5D] via-[#023E92] to-[#004999] text-white p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="h-12 w-24 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src="/images/partnerships/vbs-logo.png"
                        alt="VBS Land Assets & Infra logo"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-sky-200 font-bold">
                        REFERENCE: VBS_Land_Assets_Infra_2026.pdf
                      </p>
                      <h4 className="text-base sm:text-lg font-black text-white">
                        VBS Land Assets &amp; Infra Pvt. Ltd.
                      </h4>
                      <p className="text-xs text-sky-100 mt-0.5">
                        2 Million Safe Man Hours (CTCI / Foxconn Elephant Project) ·
                        Bureau Veritas Certified ISO 9001:2015, ISO 14001:2015 &amp; ISO 45001:2018
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {strategicPartners[1].certifications.map((cert) => (
                      <span
                        key={cert.code}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 border border-white/25 text-[11px] font-mono font-bold text-white"
                      >
                        <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
                        {cert.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* VBS Projects Grid */}
                {filteredVbsProjects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVbsProjects.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: Math.min(idx * 0.04, 0.24),
                        }}
                        onClick={() => setSelectedProject(project)}
                        className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#0284C7] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                      >
                        {/* Project Photo */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#031A5D]/70 via-transparent to-transparent" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm bg-white/95 ${
                                disciplineBadgeStyles[project.category] ||
                                disciplineBadgeStyles.Civil
                              }`}
                            >
                              {project.category}
                            </span>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#031A5D]/85 text-white backdrop-blur-sm">
                              VBS Group
                            </span>
                          </div>

                          {/* Bottom Metric */}
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold drop-shadow-sm">
                              <Maximize2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                              {project.metricValue}
                            </span>
                            {project.gallery?.length > 1 && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-sm">
                                {project.gallery.length} Photos
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Project Card Body */}
                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2.5">
                            <h4 className="text-base font-black text-[#001B79] group-hover:text-[#0284C7] transition-colors leading-snug line-clamp-2">
                              {project.title}
                            </h4>

                            <div className="space-y-1 text-[11px] text-slate-600">
                              <p className="flex items-start gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">
                                  {project.location}
                                </span>
                              </p>
                              <p className="flex items-start gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                                <span className="line-clamp-1">
                                  {project.client}
                                </span>
                              </p>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                              {project.summary}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono text-slate-500 uppercase truncate">
                              {project.secondaryMetric}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#031A5D] group-hover:text-[#0284C7] shrink-0">
                              Details
                              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-sky-200 bg-white p-10 text-center space-y-2">
                    <p className="text-sm font-bold text-[#001B79]">
                      No projects match &ldquo;{activeDiscipline}&rdquo; in the current view.
                    </p>
                    <p className="text-xs text-slate-600">
                      {!showAllVbsProjects
                        ? 'Try expanding to all 20 PDF projects or switching the discipline filter.'
                        : 'Select another discipline filter to view available projects.'}
                    </p>
                    {!showAllVbsProjects && (
                      <button
                        type="button"
                        onClick={() => setShowAllVbsProjects(true)}
                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#031A5D] text-white text-xs font-bold cursor-pointer"
                      >
                        Show All {vbsProjects.length} VBS Projects
                      </button>
                    )}
                  </div>
                )}

                {/* Explore More / Collapse Toggle */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllVbsProjects((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#031A5D] text-[#031A5D] hover:text-white border border-[#031A5D]/25 text-xs font-bold tracking-wide shadow-sm transition-all cursor-pointer min-h-[44px]"
                  >
                    <span>
                      {showAllVbsProjects
                        ? `Show Highlighted ${featuredVbsCount} Projects`
                        : `Explore More VBS Projects (+${additionalVbsCount} from PDF)`}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        showAllVbsProjects ? '-rotate-90' : 'rotate-90'
                      }`}
                    />
                  </button>
                  <p className="text-[11px] font-mono text-slate-500">
                    Showing {filteredVbsProjects.length} of {vbsProjects.length} documented VBS Group projects
                  </p>
                </div>
              </motion.div>
            ) : (
              /* Partner View: Balajee Group (Verified BICPL Brochure Portfolio) */
              <motion.div
                key="balajee-portfolio"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="rounded-2xl bg-gradient-to-r from-[#031A5D] via-[#1E3AAE] to-[#0284C7] text-white p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="h-12 w-24 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src="/images/clients/balajee.png"
                        alt="Balajee Infratech & Constructions logo"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-sky-200 font-bold">
                        REFERENCE: BICPL BROCHURE
                      </p>
                      <h4 className="text-base sm:text-lg font-black text-white">
                        Balajee Infratech &amp; Constructions Pvt. Ltd. (BICPL)
                      </h4>
                      <p className="text-xs text-sky-100 mt-0.5">
                        Since 1995 (HQ: Mumbai) · 100+ Executed Projects · 1,900+ Workforce · ISO 9001:2015, ISO 14001:2015 &amp; ISO 45001:2018
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 border border-white/25 text-[11px] font-mono font-bold text-white shrink-0 self-start lg:self-auto">
                    <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
                    {balajeeProjects.length} Featured Projects
                  </span>
                </div>

                {/* Balajee Projects Grid */}
                {filteredBalajeeProjects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBalajeeProjects.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: Math.min(idx * 0.04, 0.24),
                        }}
                        onClick={() => setSelectedProject(project)}
                        className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#0284C7] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                      >
                        {/* Project Photo */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#031A5D]/70 via-transparent to-transparent" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-sm bg-white/95 ${
                                disciplineBadgeStyles[project.category] ||
                                disciplineBadgeStyles.Civil
                              }`}
                            >
                              {project.category}
                            </span>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#031A5D]/85 text-white backdrop-blur-sm">
                              Balajee Group
                            </span>
                          </div>

                          {/* Bottom Timeframe */}
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold drop-shadow-sm">
                              <Maximize2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                              {project.metricValue}
                            </span>
                          </div>
                        </div>

                        {/* Project Card Body */}
                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2.5">
                            <h4 className="text-base font-black text-[#001B79] group-hover:text-[#0284C7] transition-colors leading-snug line-clamp-2">
                              {project.title}
                            </h4>

                            <div className="space-y-1 text-[11px] text-slate-600">
                              <p className="flex items-start gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">
                                  {project.location}
                                </span>
                              </p>
                              <p className="flex items-start gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                                <span className="line-clamp-1">
                                  {project.client}
                                </span>
                              </p>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                              {project.summary}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono text-slate-500 uppercase truncate">
                              {project.secondaryMetric}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#031A5D] group-hover:text-[#0284C7] shrink-0">
                              Details
                              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-sky-200 bg-white p-10 text-center space-y-2">
                    <p className="text-sm font-bold text-[#001B79]">
                      No projects match &ldquo;{activeDiscipline}&rdquo; in the current view.
                    </p>
                    <p className="text-xs text-slate-600">
                      Select &ldquo;All Works&rdquo; or another discipline filter to view available Balajee Group projects.
                    </p>
                  </div>
                )}

                {/* Explore More / Collapse Toggle */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllBalajeeProjects((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#031A5D] text-[#031A5D] hover:text-white border border-[#031A5D]/25 text-xs font-bold tracking-wide shadow-sm transition-all cursor-pointer min-h-[44px]"
                  >
                    <span>
                      {showAllBalajeeProjects
                        ? `Show Highlighted ${featuredBalajeeCount} Projects`
                        : `Explore More Balajee Projects (+${additionalBalajeeCount} from Brochure)`}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        showAllBalajeeProjects ? '-rotate-90' : 'rotate-90'
                      }`}
                    />
                  </button>
                  <p className="text-[11px] font-mono text-slate-500">
                    Showing {filteredBalajeeProjects.length} of {balajeeProjects.length} documented Balajee Group projects
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 5. PROJECT DETAIL MODAL (ACCESSIBLE WITH ESC + GALLERY SWITCHER)  */}
      {/* ================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#031A5D]/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-sky-200"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#031A5D] text-[#031A5D] hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero Image Gallery */}
              <div className="relative bg-slate-900">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={activeGallery[activeGalleryIdx]?.src}
                    alt={activeGallery[activeGalleryIdx]?.caption || selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {activeGallery[activeGalleryIdx]?.caption && (
                  <div className="bg-[#031A5D]/90 text-sky-100 text-xs px-5 py-2.5 flex items-center justify-between gap-4">
                    <span>{activeGallery[activeGalleryIdx].caption}</span>
                    {selectedProject.pdfRef && (
                      <span className="font-mono text-[10px] text-sky-300 shrink-0">
                        PDF {selectedProject.pdfRef}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Thumbnail Strip when multiple photos exist */}
              {activeGallery.length > 1 && (
                <div className="flex gap-2.5 px-6 pt-4">
                  {activeGallery.map((media, idx) => (
                    <button
                      key={media.src}
                      type="button"
                      onClick={() => setActiveGalleryIdx(idx)}
                      className={`h-14 w-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeGalleryIdx
                          ? 'border-[#0284C7] shadow-sm'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={media.src}
                        alt={media.caption}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#031A5D] text-white">
                      {selectedProject.partnerName}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        disciplineBadgeStyles[selectedProject.category] ||
                        disciplineBadgeStyles.Civil
                      }`}
                    >
                      {selectedProject.category}
                    </span>
                    {selectedProject.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3
                    id="partner-project-modal-title"
                    className="text-xl sm:text-2xl font-black text-[#001B79] leading-snug"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Fact Sheet Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                      Client / Executing Agency
                    </span>
                    <span className="font-bold text-[#001B79]">
                      {selectedProject.client}
                    </span>
                  </div>
                  <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                      Location
                    </span>
                    <span className="font-bold text-[#001B79]">
                      {selectedProject.location}
                    </span>
                  </div>
                  <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                      {selectedProject.metricLabel}
                    </span>
                    <span className="font-bold text-[#001B79]">
                      {selectedProject.metricValue}
                    </span>
                  </div>
                  {selectedProject.pmc ? (
                    <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                        PMC
                      </span>
                      <span className="font-bold text-[#001B79]">
                        {selectedProject.pmc}
                      </span>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                        Project Owner
                      </span>
                      <span className="font-bold text-[#001B79]">
                        {selectedProject.owner}
                      </span>
                    </div>
                  )}
                </div>

                {/* Scope Highlights */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#031A5D]">
                    Scope of Work &amp; Execution Highlights
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                  <ul className="space-y-2 pt-1">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Partner Contact Note */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
                    {selectedProject.partnerId === 'balajee-group' ? (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
                          www.balajeegroup.com
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                          info@balajeegroup.com
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
                          vbslandassets.com
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                          hello@landassets.in
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-full bg-[#031A5D] hover:bg-[#1E3AAE] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default StrategicPartnershipsSection
