import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND_LOGOS } from '../data/brands'
import { getSamplesByBrand } from '../data/samples'
import { getBrandCampaigns, getCampaignSamples, WORKFLOW_STEPS } from '../data/brandCampaigns'
import { buildCampaignLayout, isVideoSample } from '../data/campaignLayout'
import { CampaignUnitView, DocGrid, VideoTile } from './CampaignTiles'
import { getInvolvement } from '../data/involvement'
import type { BrandCampaign } from '../data/brandCampaigns'
import { FOLDERS } from '../data/sections'
import CaseStudyView from './CaseStudyView'

interface Props {
  brandName: string
  onClose: () => void
  /** Neighbours in the brand wall's reading order (see the numbers on the tiles). */
  prevBrand?: string
  nextBrand?: string
  onNavigate?: (name: string) => void
}

function CollabLogo({ name }: { name: string }) {
  const [failed, setFailed] = useState(false)
  const logo = BRAND_LOGOS[name]
  if (!logo || failed) return <span className="collab-logo-fallback">{name}</span>
  return <img src={logo} alt={name} className="collab-logo" onError={() => setFailed(true)} />
}

function WorkflowStrip() {
  return (
    <div className="workflow-strip">
      {WORKFLOW_STEPS.map((step, i) => {
        return (
          <div key={step.id} className="workflow-step">
            {i > 0 && <div className="workflow-line" />}
            <div className="workflow-dot">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                <circle cx="5" cy="5" r="3.5" />
              </svg>
            </div>
            <span className="workflow-label"><span className="wl-full">{step.short}</span><span className="wl-tiny">{step.tiny}</span></span>
          </div>
        )
      })}
    </div>
  )
}

function CampaignSection({
  campaign,
  onCaseStudyOpen,
}: {
  campaign: BrandCampaign
  onCaseStudyOpen: (id: string) => void
}) {
  const samples = getCampaignSamples(campaign)
  if (samples.length === 0) return null
  const layout = buildCampaignLayout(samples, campaign.unitDocs)
  const involvement = getInvolvement(campaign)

  return (
    <div className="campaign-section">
      <div className="campaign-section-header">
        <div className="campaign-section-meta">
          <span className="campaign-badge">Campaign</span>
          <span className="campaign-section-year">{campaign.year}</span>
          {campaign.subtitle && (
            <span className="campaign-section-subtitle">{campaign.subtitle}</span>
          )}
        </div>
        <h3 className="campaign-section-title">{campaign.title}</h3>
        {campaign.collabBrands && campaign.collabBrands.length > 0 && (
          <div className="campaign-collab-logos">
            <CollabLogo name={campaign.brand} />
            {campaign.collabBrands.map(name => (
              <span key={name} className="campaign-collab-pair">
                <span className="campaign-collab-x">×</span>
                <CollabLogo name={name} />
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="campaign-body">
        {layout.units.length > 1 ? (
          <>
            {layout.shared.length > 0 && (
              <div className="shared-docs">
                <span className="shared-docs-stamp">shared by all videos</span>
                <DocGrid docs={layout.shared} onCaseStudyOpen={onCaseStudyOpen} />
              </div>
            )}
            <div className="units-grid">
              {layout.units.map(unit => (
                <CampaignUnitView key={unit.video.id} unit={unit} compact onCaseStudyOpen={onCaseStudyOpen} />
              ))}
            </div>
          </>
        ) : (
          <>
            <DocGrid docs={layout.shared} onCaseStudyOpen={onCaseStudyOpen} />
            {layout.units.map(unit => (
              <CampaignUnitView key={unit.video.id} unit={unit} onCaseStudyOpen={onCaseStudyOpen} />
            ))}
          </>
        )}
        <DocGrid docs={layout.docsOnly} onCaseStudyOpen={onCaseStudyOpen} />
        {involvement && (
          <div className="involvement-note">
            <span className="tile-tape involvement-tape" aria-hidden="true" />
            <b>What I did:</b> {involvement.text}
            {involvement.draft && <span className="involvement-draft"> · draft, to be reviewed</span>}
          </div>
        )}
      </div>
    </div>
  )
}

export default function BrandSamplesView({ brandName, onClose, prevBrand, nextBrand, onNavigate }: Props) {
  const [logoFailed, setLogoFailed] = useState(false)
  const [activeCaseStudy, setActiveCaseStudy] = useState<string | null>(null)

  useEffect(() => {
    setLogoFailed(false); setActiveCaseStudy(null)
    document.querySelector('.area-overlay')?.scrollTo({ top: 0 })
  }, [brandName])

  const logo = BRAND_LOGOS[brandName]
  const caseStudyFolder = FOLDERS.find(f => f.id === 'campaigns')!

  // Defined campaigns for this brand
  const definedCampaigns = getBrandCampaigns(brandName)

  // Auto-group: samples not covered by any defined campaign
  const coveredIds = new Set(definedCampaigns.flatMap(c => c.sampleIds))
  const allSamples = getSamplesByBrand(brandName)
  const ungrouped = allSamples.filter(s => !coveredIds.has(s.id))

  const totalCount = allSamples.length
  const videoCount = allSamples.filter(isVideoSample).length
  const docCount = totalCount - videoCount
  const countText = `${totalCount} asset${totalCount !== 1 ? 's' : ''} · ${videoCount} video${videoCount !== 1 ? 's' : ''} · ${docCount} document${docCount !== 1 ? 's' : ''}`

  return (
    <>
      <motion.div
        className="area-overlay"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div key={brandName} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}>
        {/* Header */}
        <div className="area-overlay-header" style={{ background: '#DEC5C8', color: '#641F36' }}>
          <div className="area-overlay-inner">
            <div className="area-breadcrumb">
              <motion.button
                className="area-back"
                style={{ color: '#641F36', borderColor: 'rgba(100,31,54,0.25)' }}
                onClick={onClose}
                whileHover={{ x: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M19 12H5m7-7-7 7 7 7" />
                </svg>
                All Brands
              </motion.button>
              {(prevBrand || nextBrand) && (
                <div className="brand-pager">
                  {prevBrand && (
                    <button type="button" className="brand-pager-btn" onClick={() => onNavigate?.(prevBrand)} aria-label={`Previous brand: ${prevBrand}`}>
                      <span aria-hidden="true">←</span> {prevBrand}
                    </button>
                  )}
                  {nextBrand && (
                    <button type="button" className="brand-pager-btn" onClick={() => onNavigate?.(nextBrand)} aria-label={`Next brand: ${nextBrand}`}>
                      {nextBrand} <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <div style={{ marginTop: 24, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 16 }}>
              {logo && !logoFailed ? (
                <img
                  src={logo}
                  alt={brandName}
                  onError={() => setLogoFailed(true)}
                  style={{ height: 56, maxWidth: 180, objectFit: 'contain' }}
                />
              ) : (
                <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>{brandName}</span>
              )}
            </div>

            <h2 className="area-overlay-title" style={{ marginTop: 6 }}>Campaign Work</h2>
            <p className="area-overlay-desc" style={{ marginTop: 4 }}>
              {definedCampaigns.length > 0
                ? `${definedCampaigns.length} campaign${definedCampaigns.length > 1 ? 's' : ''} · ${countText}`
                : countText}
            </p>
            <div className="workflow-header">
              <WorkflowStrip />
              <span className="workflow-header-note">every campaign below follows this path</span>
            </div>
          </div>
        </div>

        {/* Campaign sections */}
        <div className="area-samples-body">
          {definedCampaigns.length === 0 && ungrouped.length === 0 && (
            <div style={{ padding: '48px 24px', textAlign: 'center', color: '#888', fontSize: 15 }}>
              No work samples registered for {brandName} yet.
            </div>
          )}

          {/* Defined campaigns */}
          {definedCampaigns.map(campaign => (
            <CampaignSection
              key={campaign.id}
              campaign={campaign}
              onCaseStudyOpen={setActiveCaseStudy}
            />
          ))}

          {/* Ungrouped samples */}
          {ungrouped.length > 0 && (
            <div className="campaign-section">
              <div className="campaign-section-header">
                <h3 className="campaign-section-title">Other Work</h3>
              </div>
              <div className="campaign-body">
                {ungrouped.some(isVideoSample) && (
                  <div className="video-row">
                    {ungrouped.filter(isVideoSample).map(v => <VideoTile key={v.id} sample={v} />)}
                  </div>
                )}
                <DocGrid docs={ungrouped.filter(x => !isVideoSample(x))} onCaseStudyOpen={setActiveCaseStudy} />
              </div>
            </div>
          )}
        </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {activeCaseStudy && (
          <CaseStudyView
            key={activeCaseStudy}
            caseStudyId={activeCaseStudy}
            folder={caseStudyFolder}
            onClose={() => setActiveCaseStudy(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
