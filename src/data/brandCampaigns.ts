import { SAMPLES } from './samples'
import type { SectionId } from './sections'
import type { Sample } from './samples'

export interface BrandCampaign {
  id: string
  brand: string
  title: string
  subtitle?: string
  year: string
  sampleIds: string[]
  /** Other brands this campaign was run in collaboration with — their logos render alongside the primary brand's. */
  collabBrands?: string[]
  /** Optional manual pairing for multi-video campaigns: video sample id -> ids of the documents that belong to that video. */
  unitDocs?: Record<string, string[]>
  /** First-person 'what I did' blurb for this campaign. */
  involvement?: string
  /** True while the blurb is an unreviewed first-pass draft (shown flagged in dev, hidden from visitors until reviewed). */
  involvementDraft?: boolean
}

export const BRAND_CAMPAIGNS: BrandCampaign[] = [
  // ── Wardah ───────────────────────────────────────────────────
  {
    id: 'wardah-nmf-amino-facewash',
    brand: 'Wardah',
    title: 'NMF Amino Face Wash',
    subtitle: 'Digital activation — Content Hijack concept',
    year: '2024',
    sampleIds: [
      'wardah-nmf-amino-campaign-brief',
      'wardah-nmf-facewash-digital-activation-kol-brief',
      'wardah-nmf-amino-campaign-brief-sourcing',
      'wardah-nmf-amino-campaign-brief-direction',
      'wardah-nmf-amino-campaign-brief-wardrobe',
      'wardah-nmf-amino-campaign-brief-creator',
      'wardah-nmf-amino-face-wash-script',
      'wardah-nmf-amino-face-wash-script-direction',
      'wardah-nmf-amino-face-wash-script-visual',
      'wardah-nmf-amino-face-wash-script-creator',
      'wardah-nmf-facewash-digital-activation-reels-storyline',
      'wardah-nmf-insight-reels',
      'wardah-nmf-insight-story',
      'wardah-nmf-insight-reels-creator',
      'wardah-nmf-insight-story-creator',
      'wardah-nmf-insight-reels-2',
      'wardah-nmf-amino-ugc-1',
    ],
  },
  {
    id: 'wardah-bright-foam',
    brand: 'Wardah',
    title: 'Wardah — Perfect Bright Creamy Foam',
    subtitle: 'Bright + Smooth Glow — Acid Mantle Expert Technology',
    year: '2024',
    sampleIds: [
      'wardah-bright-foam-brief',
      'wardah-bright-foam-storyline',
      'wardah-bright-foam-insight',
      'wardah-bright-foam-ugc-1',
    ],
  },

  // ── Biore ────────────────────────────────────────────────────
  {
    id: 'biore-uv-fresh-bright',
    brand: 'Biore',
    title: 'Biore — UV Fresh & Bright',
    subtitle: '"My Face My Way" — Oil Control Matte & Instant Cover',
    year: '2025',
    sampleIds: [
      'biore-uv-fresh-bright-brief',
      'biore-uv-instant-cover-storyline',
      'biore-uv-fresh-bright-insight',
      'biore-uv-fresh-bright-ugc-1',
      'biore-uv-fresh-bright-ugc-2',
      'biore-uv-fresh-bright-ugc-3',
    ],
  },
  {
    id: 'wardah-lazada-brand-day',
    brand: 'Wardah',
    title: 'Lazada Brand Day',
    subtitle: 'NMF Amino Facewash — IG Stories activation',
    year: '2024',
    sampleIds: [
      'wardah-lazada-brandday-nmf-facewash-ugc',
    ],
  },
  {
    id: 'wardah-renew-you-crystal-secret',
    brand: 'Wardah',
    title: 'Renew You × Crystal Secret',
    subtitle: '5D Glow Skin — Trilogy Skin Barrier™',
    year: '2024',
    sampleIds: [
      'wardah-renew-you-crystal-secret-brief',
      'wardah-renew-you-crystal-secret-tiktok-insight',
      'wardah-renew-you-crystal-secret-ugc',
    ],
  },
  {
    id: 'wardah-renew-you-retinol-night-cream',
    brand: 'Wardah',
    title: 'Wardah — Renew You Retinol Night Cream',
    subtitle: 'Creator UGC',
    year: '2026',
    sampleIds: ['wardah-renew-you-retinol-ugc-1'],
  },
  {
    id: 'wardah-renew-you-regime',
    brand: 'Wardah',
    title: 'Wardah — Renew You Regime',
    subtitle: 'Cell-Power™ Serum & Night Cream — Retinol for beginners',
    year: '2023',
    sampleIds: [
      'wardah-renew-you-regime-brief',
      'wardah-renew-you-regime-insight',
      'wardah-renew-you-regime-ugc-1',
    ],
  },
  {
    id: 'wardah-skin-update',
    brand: 'Wardah',
    title: 'Wardah — Skin Update',
    subtitle: 'NMF Amino Face Wash — 3-variant Reels & IG Story (Astariri)',
    year: '2026',
    sampleIds: [
      'wardah-skin-update-ugc-1',
      'wardah-skin-update-ugc-2',
      'wardah-skin-update-ugc-3',
    ],
  },
  {
    id: 'wardah-lash-serum-mascara',
    brand: 'Wardah',
    title: 'Wardah — Lash Serum × Mascara',
    subtitle: '"Halal Lash Extension Look" — Volume Expert Mascara + Brow Lash Serum',
    year: '2024',
    sampleIds: [
      'wardah-lash-serum-mascara-brief',
      'wardah-lash-serum-mascara-insight',
      'wardah-lash-serum-mascara-ugc-1',
    ],
  },
  {
    id: 'wardah-colorfit-cushion',
    brand: 'Wardah',
    title: 'Wardah — Colorfit Cushion',
    subtitle: 'NEW Colorfit Perfect Glow Cushion — "Cushion Sopan" positioning',
    year: '2026',
    sampleIds: [
      'wardah-colorfit-cushion-brief',
      'wardah-colorfit-cushion-script',
      'wardah-colorfit-cushion-insight',
      'wardah-colorfit-cushion-ugc-1',
    ],
  },
  {
    id: 'wardah-multidimensional-glow',
    brand: 'Wardah',
    title: 'Day & Night Cream',
    subtitle: 'Multidimensional Glow — Glow Rhytm campaign',
    year: '2024',
    sampleIds: ['wardah-multidimensional-glow-kol-brief'],
  },
  {
    id: 'wardah-hydra-rose',
    brand: 'Wardah',
    title: 'Hydra Rose',
    subtitle: 'UGC script & creator management',
    year: '2024',
    sampleIds: [
      'wardah-hydra-rose-ugc-brief',
      'wardah-hydra-rose-ugc-brief-direction',
      'wardah-hydra-rose-ugc-script',
      'wardah-hydra-rose-ugc-script-creator',
    ],
  },

  // ── Bio-Oil ──────────────────────────────────────────────────
  {
    id: 'bio-oil-skincare-oil-natural',
    brand: 'Bio-Oil',
    title: 'Skincare Oil (Natural)',
    subtitle: 'IG Reels + Stories — #BioOilHealthySkinHabits',
    year: '2025',
    sampleIds: [
      'bio-oil-skincare-oil-natural-kol-brief',
      'bio-oil-skincare-oil-natural-brief-alt',
      'bio-oil-skincare-oil-natural-ugc',
      'bio-oil-skincare-oil-natural-reels-insight',
      'bio-oil-skincare-oil-natural-stories-insight',
    ],
  },

  // ── BODimax ──────────────────────────────────────────────────
  {
    id: 'bodimax-campaign',
    brand: 'BODimax',
    title: 'BODimax — Brand Campaign',
    subtitle: 'IG Stories creator activation',
    year: '2024',
    sampleIds: [
      'bodimax-kol-brief',
      'bodimax-ugc-1',
    ],
  },

  // ── Iswhite ──────────────────────────────────────────────────
  {
    id: 'iswhite-body-mask-home-spa',
    brand: 'Iswhite',
    title: 'Iswhite — Body Mask "Home Spa Day at Home" Campaign',
    subtitle: '1x TikTok / Reels · Iswhite Body Mask · home spa routine · brighten, moisturize & even skin tone',
    year: '2025',
    sampleIds: [
      'iswhite-body-mask-storyline',
      'iswhite-body-mask-ugc-1',
    ],
  },

  // ── Asthin ───────────────────────────────────────────────────
  {
    id: 'asthin-force-tiktok-30-is-new-20',
    brand: 'Asthin',
    title: 'Asthin Force 12 — "30 is the New 20" TikTok Campaign',
    subtitle: '1x TikTok · Astaxanthin 12mg skin supplement · 248K views · 217.9K reach · 868 saves · @ashtinforce.id',
    year: '2025',
    sampleIds: [
      'asthin-force-kol-brief',
      'asthin-force-tiktok-storyline',
      'asthin-force-tiktok-insight',
      'asthin-force-tiktok-ugc-1',
    ],
  },

  // ── KIVA ─────────────────────────────────────────────────────
  {
    id: 'kiva-anniversary-reels',
    brand: 'KIVA',
    title: 'KIVA Beauty — 1st Anniversary "Disco Glam Look" Campaign',
    subtitle: '1x IG Reels · Stain Me Liptint + Intense Precision Jetliner · 30.4K plays · 20.2K reach · #K1VAANNIVERSARY',
    year: '2024',
    sampleIds: [
      'kiva-anniversary-kol-brief',
      'kiva-anniversary-reels-insight',
      'kiva-anniversary-ugc-1',
    ],
  },

  // ── BI·ES ────────────────────────────────────────────────────
  {
    id: 'bies-ig-stories-year-end-sale',
    brand: 'BI·ES',
    title: 'BI·ES — Year End Sale IG Stories Campaign',
    subtitle: 'European perfumery — Golden Woman + Blossom Garden Gift Set · Year End Sale up to 50% · December 2022',
    year: '2022',
    sampleIds: [
      'bies-ig-stories-kol-brief',
      'bies-product-knowledge',
      'bies-ig-stories-ugc-1',
      'bies-ig-stories-ugc-2',
      'bies-ig-stories-ugc-3',
    ],
  },

  // ── Skinmurch ────────────────────────────────────────────────
  {
    id: 'skinmurch-retinal-2-ig-stories',
    brand: 'Skinmurch',
    title: 'Skinmurch — MATC Retinal "No Editing At All" IG Stories Campaign',
    subtitle: 'IG Story Session · @astaririri · 38.9K views · 36K reach · 325 sticker taps · before-after husband skin result · "muka e bojo"',
    year: '2025',
    sampleIds: [
      'skinmurch-retinal-2-kol-brief',
      'skinmurch-matc-retinal-insight',
      'skinmurch-retinal-2-ugc-1',
      'skinmurch-matc-retinal-before-after',
    ],
  },

  {
    id: 'skinmurch-matc-boosting-retinal',
    brand: 'Skinmurch',
    title: 'Skinmurch — MATC Boosting Retinal Chroma Version Campaign',
    subtitle: 'Product brief & education · MATC Boosting Retinal Chroma · beginner retinal tips · sandwich technique · retinal layering guide',
    year: '2024',
    sampleIds: [
      'skinmurch-matc-retinal-brief',
      'skinmurch-matc-retinal-ugc-1',
      'skinmurch-matc-retinal-ugc-2',
      'skinmurch-matc-retinal-ugc-3',
    ],
  },

  // ── Cultusia ─────────────────────────────────────────────────
  {
    id: 'cultusia-natural-color-hair-dye',
    brand: 'Cultusia',
    title: 'Cultusia — Natural Color Hair Dye Campaign',
    subtitle: 'KOL brief · Cultusia Natural Color with Olive Oil + Keratin · 6 shades · 30-min at-home hair coloring · "Unleash Your True Color"',
    year: '2024',
    sampleIds: [
      'cultusia-natural-color-kol-brief',
      'cultusia-natural-color-ugc-1',
    ],
  },

  // ── BIOAQUA ──────────────────────────────────────────────────
  {
    id: 'bioaqua-doraemon-sheetmask',
    brand: 'BIOAQUA',
    title: 'BIOAQUA × Doraemon — Limited Edition Sheet Mask',
    subtitle: 'Mega-Macro TikTok — PR unboxing + Super Brand Day #BIOAQUAxDoraemon',
    year: '2024',
    sampleIds: [
      'bioaqua-doraemon-kol-brief',
      'bioaqua-doraemon-pr-package-visual',
      'bioaqua-doraemon-sheetmask-ugc',
    ],
  },

  {
    id: 'bioaqua-nayeon-marsturizer',
    brand: 'BIOAQUA',
    title: 'Nayeon Skincare — 8x Ceramide Marsturizer',
    subtitle: 'Product knowledge · MARSturizer™ ingredient · skin barrier + hydration',
    year: '2023',
    sampleIds: [
      'bioaqua-marsturizer-prod-know',
    ],
  },

  {
    id: 'bioaqua-retinol-6x-gentle-a',
    brand: 'BIOAQUA',
    title: 'BIOAQUA — 6X Gentle-A Retinal Serum TikTok Campaign',
    subtitle: 'TikTok Macro-Mega · Face yoga + retinol review · Slow-release encapsulation · Golden Formula · BIOAQUA Protection skin insurance · #BIOAQUA #RightSkincare #RealBeauty',
    year: '2024',
    sampleIds: [
      'bioaqua-retinol-6x-gentle-a-brief',
      'bioaqua-retinol-ugc-1',
      'bioaqua-retinol-ugc-2',
      'bioaqua-retinol-ugc-3',
    ],
  },

  // ── Make Over ────────────────────────────────────────────────
  {
    id: 'makeover-powerstay-glazed-lips',
    brand: 'Make Over',
    title: 'Make Over — Powerstay Glazed Lock Lip Pigment TikTok Campaign',
    subtitle: 'TikTok Mega · 24H Uncrackable challenge · 12 shades · 20K views · 2,081 likes · 15,216 viewers · 92% non-followers · 80% female audience · 92.6% Indonesia',
    year: '2023',
    sampleIds: [
      'makeover-glazed-lips-brief',
      'makeover-glazed-lips-insight',
      'makeover-glazed-lips-storyline',
      'makeover-glazed-lips-ugc-1',
    ],
  },
  {
    id: 'makeover-hydrastay-cushion',
    brand: 'Make Over',
    title: 'Make Over — Hydrastay Cushion',
    subtitle: 'Hydrastay Lite Glow Cushion — "Finally Finding Myself" shade-match hook',
    year: '2026',
    sampleIds: [
      'makeover-hydrastay-cushion-brief',
      'makeover-hydrastay-cushion-ugc-1',
      'makeover-hydrastay-cushion-ugc-2',
    ],
  },

  // ── HaruHaru Wonder ──────────────────────────────────────────
  {
    id: 'haruharu-wonder-influencer-campaign',
    brand: 'HaruHaru Wonder',
    title: 'HaruHaru Wonder — Influencer Campaign',
    subtitle: 'KOL influencer brief · Black Rice skincare line · IG Stories / Reels activation',
    year: '2024',
    sampleIds: [
      'haruharu-wonder-influencer-brief',
      'haruharu-wonder-ugc-1',
      'haruharu-wonder-ugc-2',
      'haruharu-wonder-ugc-3',
      'haruharu-wonder-ugc-4',
    ],
  },

  // ── Pratista ─────────────────────────────────────────────────
  {
    id: 'pratista-hyalu-hydrating-toner',
    brand: 'Pratista',
    title: 'Pratista — Hyalu Hydrating Toner Campaign',
    subtitle: 'KOL campaign · Hyalu Hydrating Toner · IG Reels activation',
    year: '2025',
    sampleIds: [
      'pratista-hyalu-hydrating-toner-storyline',
      'pratista-hyalu-hydrating-toner-insight',
      'pratista-hyalu-hydrating-toner-ugc-1',
      'pratista-hyalu-hydrating-toner-ugc-2',
      'pratista-hyalu-hydrating-toner-ugc-3',
    ],
  },

  // ── Flimty ───────────────────────────────────────────────────
  {
    id: 'flimty-campaign',
    brand: 'Flimty',
    title: 'Flimty — KOL Campaign',
    subtitle: 'KOL campaign insight · Flimty fiber drink',
    year: '2025',
    sampleIds: [
      'flimty-campaign-insight',
      'flimty-campaign-ugc-1',
    ],
  },

  // ── Tokaed ───────────────────────────────────────────────────
  {
    id: 'tokaed-triangle-bra-pad',
    brand: 'Tokaed',
    title: 'Tokaed — Triangle Bra Pad Campaign',
    subtitle: 'KOL brief · Triangle Bra Pad · creator activation',
    year: '2025',
    sampleIds: [
      'tokaed-triangle-bra-pad-brief',
      'tokaed-triangle-bra-pad-ugc-1',
      'tokaed-triangle-bra-pad-ugc-2',
      'tokaed-triangle-bra-pad-ugc-3',
    ],
  },

  // ── Purekids ─────────────────────────────────────────────────
  {
    id: 'purekids-itchy-cream',
    brand: 'Purekids',
    title: 'Purekids — Itchy Cream Campaign',
    subtitle: 'KOL brief · Itchy Cream · creator activation',
    year: '2024',
    sampleIds: [
      'purekids-itchy-cream-brief',
      'purekids-itchy-cream-insight',
      'purekids-itchy-cream-ugc-1',
    ],
  },
  {
    id: 'purekids-toothpaste',
    brand: 'Purekids',
    title: 'Purekids — Toothpaste Advanced',
    subtitle: '"Bye Bye Gigi Caries" — mom & kid live experience',
    year: '2024',
    sampleIds: [
      'purekids-toothpaste-brief',
      'purekids-toothpaste-storyline',
      'purekids-toothpaste-insight',
      'purekids-toothpaste-ugc-1',
    ],
  },

  // ── Finally Found You ────────────────────────────────────────
  {
    id: 'ffy-moisturizer-toner-kak-riri',
    brand: 'Finally Found You',
    title: 'Moisturizer & Toner',
    subtitle: 'Kak Riri — IG Stories UGC activation',
    year: '2025',
    sampleIds: [
      'ffy-moisturizer-toner-igs-storyline-creator',
      'ffy-moisturizer-toner-igs-ugc-1',
      'ffy-moisturizer-toner-igs-ugc-2',
      'ffy-moisturizer-toner-igs-ugc-3',
      'ffy-moisturizer-toner-igs-ugc-4',
      'ffy-moisturizer-toner-igs-insight',
    ],
  },

  // ── Natur-E ──────────────────────────────────────────────────
  {
    id: 'natur-e-ceraglow-hyaluglow',
    brand: 'Natur-E',
    title: 'CeraGlow & Hyaluglow Serum',
    subtitle: 'Natur-E × Sunny Dahye — Mega Macro KOL activation',
    year: '2023',
    sampleIds: [
      'natur-e-ceraglow-hyaluglow-kol-brief',
      'natur-e-ceraglow-hyaluglow-ugc',
      'natur-e-ceraglow-hyaluglow-tiktok-insight',
      'natur-e-ceraglow-hyaluglow-insight-2',
      'natur-e-ceraglow-hyaluglow-insight-3',
      'natur-e-ceraglow-hyaluglow-ugc-2',
    ],
  },
  {
    id: 'natur-e-advanced-astari-riri',
    brand: 'Natur-E',
    title: 'Advanced Full Series',
    subtitle: 'Astari Riri — IG Reels + Stories KOL activation',
    year: '2025',
    sampleIds: [
      'natur-e-advanced-brief',
      'natur-e-advanced-brief-direction',
      'natur-e-advanced-brief-wardrobe',
      'natur-e-graphic-visual',
      'natur-e-advanced-starter-bundle-social-post',
      'natur-e-advanced-astari-riri-reels-ugc',
      'natur-e-advanced-astari-riri-stories-ugc-1',
      'natur-e-advanced-astari-riri-stories-ugc-2',
      'natur-e-advanced-astari-riri-ugc-extra',
      'natur-e-advanced-insight',
      'natur-e-advanced-reel-insight',
      'natur-e-advanced-stories-insight-1',
      'natur-e-advanced-stories-insight-2',
    ],
  },
  {
    id: 'natur-e-advanced-2022',
    brand: 'Natur-E',
    title: 'Natur-E — Advanced (2022)',
    subtitle: '"Hidden gem" anti-aging review — PopBela Beauty Award winner',
    year: '2022',
    sampleIds: ['natur-e-advanced-2022-brief', 'natur-e-advanced-2022-insight', 'natur-e-advanced-2022-ugc-1'],
  },
  {
    id: 'natur-e-advanced-2023',
    brand: 'Natur-E',
    title: 'Natur-E — Advanced (2023)',
    subtitle: '"Hidden gem" anti-aging review — second wave',
    year: '2023',
    sampleIds: [
      'natur-e-advanced-2023-brief',
      'natur-e-advanced-2023-insight',
      'natur-e-advanced-2023-ugc-1',
      'natur-e-advanced-2023-ugc-2',
      'natur-e-advanced-2023-ugc-3',
    ],
  },

  // ── Activgluta ───────────────────────────────────────────────
  {
    id: 'activgluta-ig-tiktok-campaign',
    brand: 'Tomo Kenko',
    title: 'Activgluta — Instagram & TikTok Campaign',
    subtitle: 'IG Stories + TikTok — beauty supplement activation',
    year: '2025',
    sampleIds: [
      'activgluta-instagram-insight',
      'activgluta-tiktok-insight',
      'activgluta-ig-tiktok-campaign-ugc-1',
      'activgluta-ig-tiktok-campaign-ugc-2',
    ],
  },

  // ── BLP Beauty ───────────────────────────────────────────────
  {
    id: 'blp-beauty-holiday-gift-sets',
    brand: 'BLP Beauty',
    title: 'Holiday Gift Sets',
    subtitle: 'Holiday 1 & 2 — KOL brief & creative direction',
    year: '2024',
    sampleIds: ['blp-beauty-holiday-gift-set-brief', 'blp-beauty-holiday-gift-set-brief-direction', 'blp-beauty-holiday-gift-set-ugc-1'],
  },

  // ── BabyGo ───────────────────────────────────────────────────
  {
    id: 'babygo-brand-profile-activation',
    brand: 'BabyGo',
    title: 'Brand Profile & Creator Brief',
    subtitle: 'Diaper bags & accessories — creator onboarding',
    year: '2024',
    sampleIds: ['babygo-brand-profile', 'babygo-brand-profile-creator'],
  },

  // ── Beauty of Joseon ─────────────────────────────────────────
  {
    id: 'boj-light-on-ginseng',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Light On Serum & Ginseng Moist Sun Serum',
    subtitle: 'Centella + Vitamin C serum, Ginseng sunscreen — IG & TikTok',
    year: '2025',
    sampleIds: [
      'beautyofjoseon-kol-brief',
      'beautyofjoseon-kol-brief-direction',
      'beautyofjoseon-kol-brief-wardrobe',
      'beautyofjoseon-kol-brief-creator',
      'beautyofjoseon-tiktok-skincare-script-creator',
      'beautyofjoseon-tiktok-skincare-script-copy',
    ],
  },
  {
    id: 'boj-green-ginseng',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Green Plum Toner & Ginseng Serum',
    subtitle: 'Green Plum Refreshing Toner AHA+BHA + Ginseng Moist Sun Serum',
    year: '2025',
    sampleIds: [
      'boj-green-ginseng-brief',
      'boj-green-ginseng-ugc-1',
      'boj-green-ginseng-ugc-2',
      'boj-green-ginseng-ugc-3',
    ],
  },
  {
    id: 'boj-sunscreen-og-aquafresh',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Sunscreen OG & Aquafresh',
    subtitle: 'Rice + Probiotics (Original) vs Aqua-Fresh Rice + B5',
    year: '2025',
    sampleIds: [
      'boj-sunscreen-og-aquafresh-brief',
      'boj-sunscreen-og-aquafresh-pr-brief',
      'beautyofjoseon-rice-probiotics-sunscreen-visual',
      'beautyofjoseon-tiktok-sunscreen-comparison-script-creator',
      'beautyofjoseon-tiktok-sunscreen-comparison-script-copy',
      'beautyofjoseon-ig-stories-sunscreen-script-creator',
      'beautyofjoseon-ig-stories-sunscreen-script-copy',
      'boj-sunscreen-og-ugc-1',
      'boj-sunscreen-og-ugc-2',
      'boj-sunscreen-aquafresh-ugc-1',
    ],
  },
  {
    id: 'boj-sunscreen-rice-probiotics',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Sunscreen: Rice + Probiotics',
    subtitle: 'SPF 50+ PA++++ — Style Korean Indonesia IG Story activation',
    year: '2023',
    sampleIds: [
      'boj-sunscreen-rice-probiotics-brief',
      'boj-sunscreen-rice-probiotics-insight',
      'boj-sunscreen-rice-probiotics-ugc-1',
      'boj-sunscreen-rice-probiotics-ugc-2',
      'boj-sunscreen-rice-probiotics-ugc-3',
    ],
  },
  {
    id: 'boj-rice-honey',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Rice & Honey',
    subtitle: 'Glow Replenishing Rice Milk Toner + Ground Rice and Honey Glow Mask',
    year: '2025',
    sampleIds: [
      'boj-rice-honey-brief',
      'beautyofjoseon-ig-reels-bts-storyboard',
      'beautyofjoseon-ig-reels-bts-script-creator',
      'beautyofjoseon-ig-reels-bts-script-copy',
      'boj-rice-honey-ugc-1',
    ],
  },
  {
    id: 'boj-10-serums',
    brand: 'Beauty of Joseon',
    title: 'BOJ — 10 New Serums',
    subtitle: 'Product knowledge · creator activation',
    year: '2025',
    sampleIds: [
      'boj-10-serums-brief',
      'beautyofjoseon-tiktok-filter-script-creator',
      'beautyofjoseon-tiktok-filter-script-copy',
      'beautyofjoseon-tiktok-filter-hook',
      'boj-10-serums-ugc-1',
    ],
  },
  {
    id: 'boj-apricot-peeling-gel',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Apricot Peeling Gel',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'boj-apricot-peeling-gel-brief',
      'boj-apricot-peeling-gel-ugc-1',
    ],
  },
  {
    id: 'boj-hanbang-kit',
    brand: 'Beauty of Joseon',
    title: 'BOJ — Hanbang Discovery Kit',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'boj-hanbang-kit-brief',
      'boj-hanbang-kit-ugc-1',
    ],
  },
  {
    id: 'boj-k-beauty-fest',
    brand: 'Beauty of Joseon',
    title: 'BOJ — K-Beauty Fest',
    subtitle: 'KOL visit brief · booth activation · creator UGC',
    year: '2024',
    sampleIds: [
      'boj-k-beauty-fest-brief',
      'boj-k-beauty-fest-ugc-photo',
      'boj-k-beauty-fest-ugc-1',
    ],
  },

  // ── Brighty ──────────────────────────────────────────────────
  {
    id: 'brighty-20pct-peeling-solution',
    brand: 'Brighty',
    title: '20% Peeling Solution',
    subtitle: 'Instagram Stories — 5-set campaign activation',
    year: '2025',
    sampleIds: [
      'brighty-peeling-solution-product-knowledge',
      'brighty-peeling-solution-product-knowledge-creator',
      'brighty-stories-insight-1',
      'brighty-stories-insight-2',
      'brighty-stories-insight-3',
      'brighty-stories-insight-4',
      'brighty-stories-insight-5',
      'brighty-stories-insight-6',
      'brighty-peeling-solution-ugc-1',
    ],
  },
  {
    id: 'brighty-peeling-solution-2-campaign',
    brand: 'Brighty',
    title: 'Brighty — Peeling Solution 2',
    subtitle: 'Instagram Stories activation · creator UGC',
    year: '2026',
    sampleIds: [
      'brighty-stories-insight-7',
      'brighty-peeling-solution-2-ugc-1',
      'brighty-peeling-solution-2-ugc-2',
    ],
  },
  {
    id: 'brighty-brightening-soap-campaign',
    brand: 'Brighty',
    title: 'Brighty — Brightening Soap',
    subtitle: 'Instagram Stories activation · creator UGC',
    year: '2026',
    sampleIds: [
      'brighty-brightening-soap-insight-1',
      'brighty-brightening-soap-insight-2',
      'brighty-brightening-soap-ugc-1',
      'brighty-brightening-soap-ugc-2',
    ],
  },
  {
    id: 'brighty-underarm-brightening-update',
    brand: 'Brighty',
    title: 'Brighty — Underarm Brightening Update',
    subtitle: '"Bantu Cerahin Keti" — Instagram Stories insight',
    year: '2026',
    sampleIds: ['brighty-underarm-visual', 'brighty-underarm-insight'],
  },
  {
    id: 'brighty-brief-1-campaign',
    brand: 'Brighty',
    title: 'Brighty — Good Body Odor & Glowing Underarm Gel',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-1',
      'brighty-brief-1-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-2-campaign',
    brand: 'Brighty',
    title: 'Brighty — One-Year Underarm Care Update',
    subtitle: 'Brief · UGC flatlay · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-2',
      'brighty-brief-2-ugc-photo',
      'brighty-brief-2-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-3-campaign',
    brand: 'Brighty',
    title: 'Brighty — AHA HERO',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-3',
      'brighty-brief-3-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-4-campaign',
    brand: 'Brighty',
    title: 'Brighty × Mirael — Payday Promo',
    subtitle: 'Brand collaboration · brief · insight · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-4',
      'brighty-brief-4-insight',
      'brighty-brief-4-ugc-1',
    ],
    collabBrands: ['Mirael'],
  },
  {
    id: 'brighty-brief-5-campaign',
    brand: 'Brighty',
    title: 'Brighty — Gel Update & Exfoliation Education',
    subtitle: 'Brief · insight · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-5',
      'brighty-brief-5-insight',
      'brighty-brief-5-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-6-campaign',
    brand: 'Brighty',
    title: 'Brighty — Gel Promo & Waxing Strip Launch',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-6',
      'brighty-brief-6-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-7-campaign',
    brand: 'Brighty',
    title: 'Brighty — Open Brief / Creative Freedom',
    subtitle: 'Brief',
    year: '2025',
    sampleIds: [
      'brighty-brief-7',
    ],
  },
  {
    id: 'brighty-brief-8-campaign',
    brand: 'Brighty',
    title: 'Brighty — Gel Update & Exfoliation Education II',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-8',
      'brighty-brief-8-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-9-campaign',
    brand: 'Brighty',
    title: 'Brighty — Charcoal Underarm Masque Unboxing',
    subtitle: 'Brief · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-9',
      'brighty-brief-9-ugc-1',
    ],
  },
  {
    id: 'brighty-brief-10-campaign',
    brand: 'Brighty',
    title: 'Brighty — Gel, Exfoliation & Mid-Month Sale',
    subtitle: 'Brief · insight · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-10',
      'brighty-brief-10-insight',
      'brighty-brief-10-ugc-1',
      'brighty-brief-10-ugc-2',
    ],
  },
  {
    id: 'brighty-brief-11-campaign',
    brand: 'Brighty',
    title: 'Brighty — "Nemu Bayi Misterius?!"',
    subtitle: 'Charcoal Masque × Glowing Gel · brief · insight · creator activation',
    year: '2025',
    sampleIds: [
      'brighty-brief-11',
      'brighty-brief-11-insight',
      'brighty-brief-11-ugc-1',
      'brighty-brief-11-ugc-2',
      'brighty-brief-11-ugc-3',
    ],
  },

  // ── CAZI Brand ───────────────────────────────────────────────
  {
    id: 'cazi-brand-lookbook',
    brand: 'CAZI Brand',
    title: 'Fashion Lookbook',
    subtitle: 'Campaign catalogue & visual direction',
    year: '2025',
    sampleIds: ['cazi-catalogue-moodboard', 'cazi-catalogue-wardrobe', 'cazi-catalogue-visual'],
  },

  // ── Collagena ─────────────────────────────────────────────────
  {
    id: 'collagena-shk-billboard-teaser',
    brand: 'Collagena',
    title: 'Susu Awet Muda — SHK Billboard Teaser',
    subtitle: '"K-drama enthusiast" GRWM × Song Hye Kyo billboard at Bundaran HI · 1.2M views',
    year: '2024',
    sampleIds: [
      'collagena-shk-billboard-teaser-brief',
      'collagena-shk-billboard-teaser-insight',
      'collagena-shk-billboard-teaser-igs-ugc',
    ],
  },
  {
    id: 'collagena-random-questions-skit',
    brand: 'Collagena',
    title: 'Collagena — Random Questions Skit',
    subtitle: '"POV: Cewek dengan 1000 pertanyaan randomnya" — couple skit, @astaririri',
    year: '2024',
    sampleIds: [
      'collagena-random-questions-skit-script',
      'collagena-random-questions-skit-ugc-1',
    ],
  },

  // ── Ciara ────────────────────────────────────────────────────
  {
    id: 'ciara-stretch-mark-booster-cream',
    brand: 'Ciara',
    title: 'Stretch Mark Booster Cream',
    subtitle: 'Post-pregnancy storytelling — IG Reels + Stories',
    year: '2025',
    sampleIds: [
      'ciara-stretchmark-reels-script',
      'ciara-stretchmark-reels-script-direction',
      'ciara-stretchmark-reels-script-creator',
      'ciara-stretchmark-reels-script-creator-2',
      'ciara-stretchmark-ig-stories-insight-1',
      'ciara-stretchmark-ig-stories-insight-2',
      'ciara-stretchmark-ig-stories-insight-3',
      'ciara-stretchmark-ig-stories-insight-4',
      'ciara-stretchmark-ugc-photo-1',
      'ciara-stretchmark-ugc-photo-2',
      'ciara-stretchmark-ugc-photo-3',
      'ciara-stretchmark-ugc-photo-4',
      'ciara-stretchmark-ugc-photo-5',
      'ciara-stretchmark-ugc-photo-6',
      'ciara-stretchmark-ugc-video-1',
      'ciara-stretchmark-ugc-video-2',
      'ciara-stretchmark-ugc-video-3',
      'ciara-stretchmark-ugc-video-4',
      'ciara-stretchmark-ugc-video-5',
      'ciara-stretchmark-1-ugc-1',
      'ciara-stretchmark-1-ugc-2',
      'ciara-stretchmark-1-ugc-3',
      'ciara-stretchmark-1-ugc-4',
    ],
  },

  // ── Ciara × dörskin ──────────────────────────────────────────
  {
    id: 'ciara-dorskin-dual-brand-stories',
    brand: 'Ciara × dörskin',
    title: 'Dual-Brand Stories Campaign',
    subtitle: 'Cross-brand IG Stories — 584 link clicks',
    year: '2025',
    sampleIds: ['ciara-dorskin-instagram-stories-insight'],
  },

  // ── Dew Me ───────────────────────────────────────────────────
  {
    id: 'dew-me-lip-glow',
    brand: 'Dew Me',
    title: 'Lip Glow',
    subtitle: 'Lip Glow Serum & Gentle Peeling — creator UGC',
    year: '2025',
    sampleIds: ['dew-me-lip-glow-ugc'],
  },

  // ── Disney Cruise Line ───────────────────────────────────────
  {
    id: 'disney-cruise-line-creator-activation',
    brand: 'Disney Cruise Line',
    title: 'Creator Campaign',
    subtitle: 'Riri & Rama creator tickets — talent management',
    year: '2024',
    sampleIds: [
      'disney-cruise-line-brief',
      'disney-cruise-line-riri-ticket',
      'disney-cruise-line-rama-ticket',
      'disney-cruise-line-data-collection',
      'disney-cruise-line-ugc-1',
      'disney-cruise-line-ugc-2',
      'disney-cruise-line-ugc-3',
      'disney-cruise-line-ugc-4',
      'disney-cruise-line-ugc-5',
      'disney-cruise-line-ugc-add-1',
    ],
  },

  // ── Dove ─────────────────────────────────────────────────────
  {
    id: 'dove-soap-school',
    brand: 'Dove',
    title: 'Dove Soap SchoolDay',
    subtitle: 'Astari Budi — confidence storytelling IG Reels',
    year: '2025',
    sampleIds: [
      'dove-soap-school-kol-brief',
      'dove-soap-school-brief',
      'dove-soap-school-lesson-brief',
      'dove-soap-school-wardrobe',
      'dove-soap-school-kol-brief-creator',
      'dove-soap-school-reels-script-creator',
      'dove-soap-school-insight-1',
      'dove-soap-school-insight-2',
      'dove-soap-school-ugc-1',
    ],
  },
  {
    id: 'dove-hairfall-control',
    brand: 'Dove',
    title: 'Dove — Biotin Hairfall Control',
    subtitle: 'From #SalahFokus to #ScalpFokus — scalp-care hair fall campaign',
    year: '2026',
    sampleIds: [
      'dove-hairfall-control-brief',
      'dove-hairfall-control-script',
      'dove-hairfall-control-ugc-1',
    ],
  },
  {
    id: 'dove-deo-serum-jakarta-beauty',
    brand: 'Dove',
    title: 'Deo Serum — Jakarta x Beauty',
    subtitle: 'JCC Senayan event activation — IG Stories + Reels',
    year: '2025',
    sampleIds: [
      'dove-deo-serum-jxb-kol-brief',
      'dove-deo-serum-jxb-kol-brief-sourcing',
      'dove-deo-serum-jxb-kol-brief-direction',
      'dove-deo-serum-jxb-kol-brief-creator-strategy',
      'dove-jxb-deo-serum-reels-ugc',
      'dove-jxb-deo-serum-igs-ugc',
      'dove-deo-serum-jxb-ig-stories-insight',
    ],
  },
  {
    id: 'dove-deo-serum-standalone',
    brand: 'Dove',
    title: 'Deo Serum — Indonesia Launch',
    subtitle: '"Viral in Philippines & Vietnam" — 3-variant introduction',
    year: '2024',
    sampleIds: [
      'dove-deo-serum-standalone-script',
      'dove-deo-serum-standalone-insight',
      'dove-deo-serum-standalone-ugc-1',
    ],
  },
  {
    id: 'dove-baby',
    brand: 'Dove',
    title: 'Baby Dove',
    subtitle: 'Bath time care — @babydovecare IG Stories activation',
    year: '2026',
    sampleIds: [
      'dove-baby-insight-1',
      'dove-baby-insight-2',
      'dove-baby-visual',
      'dove-baby-ugc-1',
      'dove-baby-ugc-2',
    ],
  },

  // ── Eileen Grace ─────────────────────────────────────────────
  {
    id: 'eileen-grace-jelly-mask',
    brand: 'Eileen Grace',
    title: 'Jelly Mask — Multimask IG Story Activation',
    subtitle: 'Rose Jelly Mask & Deep Cleansing Black Jelly Mask',
    year: '2022',
    sampleIds: [
      'eileen-grace-jelly-mask-kol-brief',
      'eileen-grace-jelly-mask-insight',
      'eileen-grace-jelly-mask-ugc-1',
      'eileen-grace-jelly-mask-ugc-2',
      'eileen-grace-jelly-mask-ugc-3',
      'eileen-grace-jelly-mask-ugc-4',
    ],
  },
  {
    id: 'eileen-grace-ig-stories',
    brand: 'Eileen Grace',
    title: 'Instagram Stories Campaign',
    subtitle: 'Fashion brand — 4-set Stories, 424 sticker taps',
    year: '2022',
    sampleIds: ['eileen-grace-ig-stories-brief', 'eileen-grace-ig-stories-insight', 'eileen-grace-fixed-script'],
  },

  // ── ElsheSkin ─────────────────────────────────────────────────
  {
    id: 'elsheskin-radiant-advance-serum',
    brand: 'ElsheSkin',
    title: 'Radiant Advance Serum — Brightening',
    subtitle: '2-set IG Stories · 43,791 total views · 478 link clicks · 18 brightening agents',
    year: '2024',
    sampleIds: [
      'elsheskin-radiant-advance-before-after',
      'elsheskin-radiant-advance-igs-ugc',
    ],
  },
  {
    id: 'elsheskin-moisturizer',
    brand: 'ElsheSkin',
    title: 'ElsheSkin — Moisturizer',
    subtitle: 'GRWM IG Story — product application demo',
    year: '2026',
    sampleIds: ['elsheskin-moisturizer-insight', 'elsheskin-moisturizer-ugc-1'],
  },

  // ── Embryolisse ──────────────────────────────────────────────
  {
    id: 'embryolisse-lait-creme-concentre',
    brand: 'Embryolisse',
    title: 'Lait-Crème Concentré',
    subtitle: 'Viral IG Stories hack — 2,014 link clicks',
    year: '2025',
    sampleIds: [
      'embryolisse-lait-creme-case-study',
      'storyline-embryolisse',
      'storyline-embryolisse-creator',
      'embryolisse-lait-creme-ugc-stories',
      'embryolisse-insight',
    ],
  },

  // ── Emelyne ──────────────────────────────────────────────────
  {
    id: 'emelyne-burgundy-sunscreen',
    brand: 'Emelyne',
    title: 'Burgundy 2-in-1 Sunscreen',
    subtitle: 'IG Reels + Stories — creator UGC activation',
    year: '2024',
    sampleIds: [
      'emelyne-november-briefing',
      'emelyne-company-profile',
      'emelyne-burgundy-sunscreen-reels-ugc',
      'emelyne-burgundy-sunscreen-stories-ugc-1',
      'emelyne-burgundy-sunscreen-stories-ugc-2',
      'emelyne-burgundy-sunscreen-stories-ugc-3',
      'emelyne-burgundy-sunscreen-stories-ugc-4',
    ],
  },

  // ── Energen ──────────────────────────────────────────────────
  {
    id: 'energen-1week-challenge',
    brand: 'Energen',
    title: '1 Week Challenge',
    subtitle: '"Morning Rush" Working Mom TikTok — 70,642 views · 90% non-followers',
    year: '2024',
    sampleIds: [
      'energen-1week-challenge-kol-brief',
      'energen-1week-challenge-reels-script',
      'energen-1week-challenge-reels-script-creator',
      'energen-1week-challenge-tiktok-ugc',
    ],
  },

  // ── Erha ─────────────────────────────────────────────────────
  {
    id: 'erha-active-light-sunscreen',
    brand: 'Erha',
    title: 'Perfect Shield Active Light Sunscreen',
    subtitle: '"Sweet Morning Surprise" — lifestyle IG Reels',
    year: '2025',
    sampleIds: [
      'erha-active-light-sunscreen-kol-brief',
      'erha-active-light-sunscreen-product-knowledge',
      'erha-active-light-sunscreen-creator-outreach',
      'erha-active-light-sunscreen-ugc',
      'erha-active-light-sunscreen-ugc-2',
      'erha-reels-storyline-brief',
      'erha-doc-product-knowledge-pptx',
    ],
  },

  {
    id: 'erha-truwhite',
    brand: 'Erha',
    title: 'ERHA Truwhite — Dark Spot Corrector',
    subtitle: 'Niacinamide & Peptide · GenoWhite™ — IG Story brief',
    year: '2022',
    sampleIds: [
      'erha-truwhite-brief',
      'erha-truwhite-product-knowledge',
      'erha-truwhite-ugc-1',
    ],
  },
  {
    id: 'erha-watsons-talkshow',
    brand: 'Erha',
    title: 'ERHA Truwhite × Watsons Anniversary',
    subtitle: '"Truwhite, The Brightening Specialist" talkshow — #ThatsAllBright',
    year: '2022',
    sampleIds: [
      'erha-watsons-talkshow-script',
      'erha-watsons-ugc-invitation',
    ],
    collabBrands: ['Watsons'],
  },

  {
    id: 'erha-perfect-shield-hydra-clearly',
    brand: 'Erha',
    title: 'Perfect Shield — Hydra Light & Clearly Light Sunscreen',
    subtitle: '"Trying a Completely Different Makeup Style" — skin-type-matched sunscreen',
    year: '2023',
    sampleIds: [
      'erha-perfect-shield-hydra-clearly-brief',
      'erha-perfect-shield-hydra-clearly-script',
      'erha-perfect-shield-hydra-clearly-insight',
      'erha-perfect-shield-hydra-clearly-ugc-1',
    ],
  },
  {
    id: 'erha-erhair-valentines',
    brand: 'Erha',
    title: 'ERHAIR — Valentine\'s Couple Collab',
    subtitle: '"Confidence by Science" — HairGrow Shampoo/Moisturizer/Serum',
    year: '2023',
    sampleIds: [
      'erha-erhair-brief',
      'erha-erhair-insight',
      'erha-erhair-ugc-1',
    ],
  },

  // ── Firstlab ─────────────────────────────────────────────────
  {
    id: 'firstlab-probiotic-skin-essence',
    brand: 'Firstlab',
    title: 'Probiotic Skin Essence Signature',
    subtitle: 'IG Reels KOL — 69.5K plays, 59.2% non-followers',
    year: '2023',
    sampleIds: [
      'firstlab-probiotic-skin-essence-kol-brief',
      'firstlab-product-knowledge',
      'firstlab-probiotic-skin-essence-brief-direction',
      'firstlab-product-knowledge-creator',
      'firstlab-reels-insight',
      'firstlab-probiotic-skin-essence-ugc-1',
    ],
  },

  // ── G2G ──────────────────────────────────────────────────────
  {
    id: 'g2g-2in1-cushion-powder',
    brand: 'G2G',
    title: '2in1 Cushion Powder',
    subtitle: 'Creator content strategy — 6-shade product briefing',
    year: '2025',
    sampleIds: [
      'g2g-2in1-cushion-powder-product',
      'g2g-2in1-cushion-powder-creator-strategy',
      'g2g-2in1-cushion-powder-brief-2',
      'g2g-2in1-cushion-powder-storyline',
      'g2g-2in1-cushion-powder-ugc-1',
      'g2g-2in1-cushion-powder-ugc-2',
    ],
  },
  {
    id: 'g2g-perfect-cover-glow-cushion',
    brand: 'G2G',
    title: 'Perfect Cover Glow Cushion',
    subtitle: '"Makeup Kaca" glowing finish · HIGH COVERAGE 1 swipe · NO CRACK NO CREASING · 6 shades · 99K · #SelingkuhKeCushionLain',
    year: '2025',
    sampleIds: [
      'g2g-pgc-kol-brief',
      'g2g-pgc-brief-visual',
      'g2g-perfect-cover-cushion-brief-2',
      'g2g-perfect-cover-cushion-storyline',
      'g2g-perfect-cover-cushion-ugc-1',
    ],
  },
  {
    id: 'g2g-glow-cushion',
    brand: 'G2G',
    title: 'G2G Glow Cushion',
    subtitle: 'New variant — glass-skin finish · one-swipe high coverage · Rp99K · "Selingkuh Cushion Lain" hook',
    year: '2026',
    sampleIds: ['g2g-glow-cushion-storyline', 'g2g-glow-cushion-ugc-1'],
  },
  {
    id: 'g2g-tone-up-cream',
    brand: 'G2G',
    title: 'Tone Up Cream',
    subtitle: 'All-day wear test — brightens & evens skin tone in 3 seconds',
    year: '2026',
    sampleIds: ['g2g-tone-up-cream-brief', 'g2g-tone-up-cream-ugc-1'],
  },
  {
    id: 'g2g-twc',
    brand: 'G2G',
    title: 'Two Way Cake (TWC)',
    subtitle: '"POV: Lu Orangnya Dadakan" & "Makeup on the Go" — pressed powder',
    year: '2026',
    sampleIds: ['g2g-twc-brief', 'g2g-twc-makeup-on-the-go-storyline', 'g2g-twc-ugc-1'],
  },
  {
    id: 'g2g-skintint',
    brand: 'G2G',
    title: 'Skintint',
    subtitle: '"Makeup Bukber ketemu Crush" — one-finger application, buildable coverage',
    year: '2026',
    sampleIds: [
      'g2g-skintint-bukber-brief',
      'g2g-skintint-ugc-1',
      'g2g-skintint-ugc-2',
      'g2g-skintint-bukber-ugc-1',
      'g2g-skintint-bukber-ugc-2',
    ],
  },
  {
    id: 'g2g-all-day-matte-setting-spray',
    brand: 'G2G',
    title: 'All Day Matte Setting Spray',
    subtitle: 'Waterproof / transferproof / smudgeproof test — 12-hour oil control',
    year: '2026',
    sampleIds: [
      'g2g-all-day-matte-setting-spray-brief',
      'g2g-all-day-matte-setting-spray-storyline',
      'g2g-all-day-matte-setting-spray-ugc-1',
    ],
  },
  {
    id: 'g2g-serum-spray',
    brand: 'G2G',
    title: 'Serum Spray',
    subtitle: '3-in-1 primer / face mist / setting spray — White Truffle Extract, Rp70K',
    year: '2026',
    sampleIds: ['g2g-serum-spray-brief', 'g2g-serum-spray-ugc-1'],
  },
  {
    id: 'g2g-pdrn-moisturizer',
    brand: 'G2G',
    title: 'PDRN Moisturizer — Overnight Glow',
    subtitle: 'New launch — 5% Niacinamide + 1% Tranexamic Acid',
    year: '2026',
    sampleIds: ['g2g-pdrn-moisturizer-brief', 'g2g-pdrn-moisturizer-ugc-1'],
  },
  {
    id: 'g2g-lip-serum',
    brand: 'G2G',
    title: 'Lip Serum',
    subtitle: 'All new shades — Grape Jelly, Cherry Pop, Pumpkin Frost · Rp50K',
    year: '2026',
    sampleIds: ['g2g-lip-serum-brief', 'g2g-lip-serum-ugc-1'],
  },
  {
    id: 'g2g-tinted-lip-balm',
    brand: 'G2G',
    title: 'Tinted Lip Balm',
    subtitle: 'Honest reaction UGC style — plumpy, glossy in one swipe',
    year: '2026',
    sampleIds: ['g2g-tinted-lip-balm-brief', 'g2g-tinted-lip-balm-ugc-1'],
  },
  {
    id: 'g2g-body-tone-up-serum',
    brand: 'G2G',
    title: 'Body Tone Up',
    subtitle: 'New launch — body serum, moisturizes & evens skin tone',
    year: '2026',
    sampleIds: ['g2g-body-tone-up-serum-brief', 'g2g-body-tone-up-serum-ugc-1'],
  },
  {
    id: 'g2g-moisturizer-sunscreen',
    brand: 'G2G',
    title: 'Moisturizer & Sunscreen',
    subtitle: 'Blueberry 5% Ceramide Moisturizer + Ultra Light Sunscreen SPF 50 PA+++',
    year: '2026',
    sampleIds: [
      'g2g-moisturizer-brief',
      'g2g-sunscreen-brief',
      'g2g-moisturizer-sunscreen-insight',
      'g2g-moisturizer-ugc-1',
      'g2g-moisturizer-ugc-2',
      'g2g-moisturizer-ugc-3',
      'g2g-sunscreen-ugc-1',
      'g2g-sunscreen-ugc-2',
    ],
  },

  // ── Garnier ──────────────────────────────────────────────────
  {
    id: 'garnier-bright-complete-3',
    brand: 'Garnier',
    title: 'Bright Complete Serum Cleanser — Re-Engaged KOLs',
    subtitle: 'KOL re-engagement — January push, #GarnierCleanserSecerahSerum, 1 tube = 1 botol serum',
    year: '2025',
    sampleIds: [
      'garnier-bright-complete-3-kol-brief',
      'garnier-bright-complete-3-storyline',
      'garnier-bright-complete-3-ugc-1',
    ],
  },
  {
    id: 'garnier-uv-cooling',
    brand: 'Garnier',
    title: 'Super UV Cooling Watergel Sunscreen — IG Reels',
    subtitle: 'KOL IG Reels — #AntiSunspiracy, SPF50+ PA++++, -2°C cooling reveal, winter outfit challenge concept, Ramadan context',
    year: '2025',
    sampleIds: [
      'garnier-uv-cooling-kol-brief',
      'garnier-uv-cooling-storyline',
      'garnier-uv-cooling-ugc-1',
    ],
  },
  {
    id: 'garnier-serum-cleanser-tiktok',
    brand: 'Garnier',
    title: 'Bright Complete Serum Cleanser — TikTok',
    subtitle: 'KOL TikTok — horror gimmick concept, midnight skincare plot twist, #GarnierCleanserSecerahSerum',
    year: '2025',
    sampleIds: [
      'garnier-serum-cleanser-kol-brief',
      'garnier-serum-cleanser-tiktok-storyline',
      'garnier-serum-cleanser-ugc-2',
    ],
  },
  {
    id: 'garnier-serum-cleanser',
    brand: 'Garnier',
    title: 'Bright Complete Serum Cleanser — IG Reels',
    subtitle: 'KOL Pre-Buzz IG Reels — #GarnierCleanserSecerahSerum, Vitamin C, 1 tube = 1 botol serum, Dec 2024 launch',
    year: '2024',
    sampleIds: [
      'garnier-serum-cleanser-prebuzz-brief-dec',
      'garnier-serum-cleanser-reels-storyline',
      'garnier-serum-cleanser-insight',
      'garnier-serum-cleanser-ugc-1',
      'garnier-serum-cleanser-ugc-add-1',
      'garnier-serum-cleanser-ugc-add-2',
    ],
  },
  {
    id: 'garnier-ig-reels',
    brand: 'Garnier',
    title: 'Instagram Reels Campaign',
    subtitle: '57K plays — discovery-led creator content',
    year: '2024',
    sampleIds: ['garnier-reels-insight'],
  },
  {
    id: 'garnier-skin-university-2024',
    brand: 'Garnier',
    title: 'Skin University by L\'Oréal — KOL Event',
    subtitle: 'Prep School dresscode · Green Classroom + Super UV Lounge · Jan 18, 2024, The Brickhall',
    year: '2024',
    sampleIds: [
      'garnier-skin-university-kol-brief',
      'garnier-skin-university-wardrobe',
      'garnier-skin-university-igs-ugc',
      'garnier-skin-university-reels-ugc',
    ],
  },

  // ── Grace and Glow ───────────────────────────────────────────
  {
    id: 'grace-and-glow-sun-body-serum',
    brand: 'Grace and Glow',
    title: 'Grace and Glow — Brightening Sun Body Serum IG Stories Campaign',
    subtitle: 'IG Story Session · @astaririri · SPF 30 PA+++ · Alpha Arbutin + Bearberry · natural tone-up · Rp 30K / 100ml',
    year: '2024',
    sampleIds: [
      'grace-and-glow-sun-body-serum-brief',
      'grace-and-glow-sun-body-serum-ugc-video',
      'grace-and-glow-sun-body-serum-ugc-stories',
    ],
  },

  {
    id: 'grace-and-glow-dry-shampoo',
    brand: 'Grace and Glow',
    title: 'Dry Shampoo',
    subtitle: 'Daisy Breeze + Velvet Breeze — Talkative UGC format',
    year: '2025',
    sampleIds: [
      'grace-and-glow-dry-shampoo-ugc',
    ],
  },

  // ── HHRR ─────────────────────────────────────────────────────
  {
    id: 'hhrr-twin-master-eyebrow',
    brand: 'HHRR',
    title: 'Twin Master Eyebrow',
    subtitle: '0.9mm precision pencil — 3-shade launch brief',
    year: '2023',
    sampleIds: ['hhrr-twin-master-eyebrow-brief', 'hhrr-twin-master-eyebrow-brief-sourcing', 'hhrr-twin-master-eyebrow-ugc-1'],
  },

  // ── Hansaplast ───────────────────────────────────────────────
  {
    id: 'hansaplast-fit-protect-challenge',
    brand: 'Hansaplast',
    title: 'Fit & Protect Challenge',
    subtitle: 'Live activation — 2-hour fitness live with Astari Riri',
    year: '2024',
    sampleIds: [
      'hansaplast-fit-protect-live-brief',
      'hansaplast-fit-protect-live-brief-direction',
      'hansaplast-live-wardrobe-sporty',
      'hansaplast-fit-protect-live-brief-creator',
      'hansaplast-fit-protect-live-ugc-1',
      'hansaplast-fit-protect-live-ugc-2',
      'hansaplast-fit-protect-live-ugc-3',
      'hansaplast-fit-protect-live-ugc-4',
      'hansaplast-fit-protect-live-ugc-5',
    ],
  },

  // ── Herbilogy ────────────────────────────────────────────────
  {
    id: 'herbilogy-skin-health-series',
    brand: 'Herbilogy',
    title: 'Skin Health Series',
    subtitle: 'Pomegranate Peel + Healthy Skin Capsule — wellness KOL',
    year: '2023',
    sampleIds: [
      'herbilogy-skin-health-series-brief-campaign',
      'herbilogy-skin-health-series-brief-pk',
      'herbilogy-skin-health-series-brief-creator',
      'herbilogy-skin-health-ig-stories-insight',
      'herbilogy-skin-health-ugc-1',
      'herbilogy-skin-health-ugc-2',
      'herbilogy-skin-health-ugc-3',
      'herbilogy-skin-health-ugc-4',
      'herbilogy-skin-health-ugc-5',
      'herbilogy-skin-health-ugc-6',
    ],
  },

  // ── Herborist ────────────────────────────────────────────────
  {
    id: 'herborist-teh-soeltan',
    brand: 'Herborist',
    title: 'Teh Soeltan Series',
    subtitle: 'Warisan Tradisi Soeltan — tea-heritage body care KOL PR',
    year: '2025',
    sampleIds: [
      'herborist-teh-soeltan-kol-brief',
      'herborist-teh-soeltan-kol-brief-sourcing',
      'herborist-teh-soeltan-kol-brief-direction',
      'herborist-teh-soeltan-kol-brief-creator',
      'herborist-teh-soeltan-kol-creator-script',
      'herborist-soeltan-storyline',
      'herborist-soeltan-ugc-1',
    ],
  },
  {
    id: 'herborist-soeltan-launching-event',
    brand: 'Herborist',
    title: 'Teh Soeltan Series — Launching Event',
    subtitle: '#RoyalTeaHeritageBeauty — Pracimasana Mangkunegaran, Solo',
    year: '2025',
    sampleIds: [
      'herborist-launching-event-brief',
    ],
  },

  // ── Holigrels ────────────────────────────────────────────────
  {
    id: 'holigrels-sugar-princess',
    brand: 'Holigrels',
    title: 'Sugar Princess Extrait de Parfum',
    subtitle: 'EDP 30% — dramatic direct-sell IG Stories',
    year: '2026',
    sampleIds: [
      'holigrels-sugar-princess-endorsement-brief',
      'holigrels-sugar-princess-endorsement-brief-pk',
      'holigrels-sugar-princess-endorsement-brief-direction',
      'holigrels-sugar-princess-endorsement-brief-wardrobe',
      'holigrels-sugar-princess-storyline-creator',
      'holigrels-sugar-princess-ugc-1',
    ],
  },

  // ── Jacquelle ────────────────────────────────────────────────
  {
    id: 'jacquelle-cushion',
    brand: 'Jacquelle',
    title: 'Blur Tinted Cushion SPF 30+++',
    subtitle: '"Cushion Technologia" — wear-test teaser + deep review',
    year: '2025',
    sampleIds: [
      'jacquelle-cushion-brief',
      'jacquelle-cushion-storyline-teaser',
      'jacquelle-cushion-storyline-review',
      'jacquelle-cushion-insight',
      'jacquelle-cushion-ugc-1',
      'jacquelle-cushion-ugc-2',
      'jacquelle-cushion-ugc-3',
      'jacquelle-cushion-ugc-4',
    ],
  },
  {
    id: 'jacquelle-inside-out-2',
    brand: 'Jacquelle',
    title: 'Inside Out 2 Collab',
    subtitle: 'Cosplay Reels — 37K views, 58.4% non-follower discovery',
    year: '2024',
    sampleIds: ['jacquelle-reels-insight'],
  },
  {
    id: 'jacquelle-little-mermaid',
    brand: 'Jacquelle',
    title: 'The Little Mermaid Collab',
    subtitle: 'Instagram Stories — 141 sticker taps',
    year: '2025',
    sampleIds: ['jacquelle-instagram-stories-insight'],
  },

  // ── Judydoll ─────────────────────────────────────────────────
  {
    id: 'judydoll-iron-mascara',
    brand: 'Judydoll',
    title: 'Iron Mascara',
    subtitle: '"Lift Up Your Lashes" — 118K plays IG Reels',
    year: '2024',
    sampleIds: [
      'judydoll-iron-mascara-ugc',
    ],
  },


  // ── Kaila Beauté ─────────────────────────────────────────────
  {
    id: 'kaila-cushion-2in1',
    brand: 'Kaila Beauté',
    title: 'Cushion 2in1',
    subtitle: 'Full-day outing — before/after demo UGC brief',
    year: '2025',
    sampleIds: [
      'kaila-cushion-kol-brief',
      'kaila-cushion-kol-brief-direction',
      'kaila-cushion-kol-brief-visual',
      'kaila-cushion-2in1-ugc-1',
    ],
  },


  // ── Lazada ───────────────────────────────────────────────────
  {
    id: 'lazada-keluarga-ada-aja',
    brand: 'Lazada',
    title: 'Keluarga Ada Aja ALAZan',
    subtitle: 'Branded sitcom integration — 271K plays, 67.9% non-followers',
    year: '2023',
    sampleIds: [
      'lazada-keluarga-ada-aja-alazan-brief',
      'lazada-keluarga-ada-aja-alazan-brief-direction',
      'lazada-keluarga-ada-aja-alazan-wardrobe',
      'lazada-keluarga-ada-aja-alazan-reels-storyboard',
      'lazada-keluarga-ada-aja-alazan-brief-creator-strategy',
      'lazada-keluarga-ada-aja-alazan-reels-script-creator',
      'lazada-keluarga-ada-aja-alazan-ugc',
      'lazada-keluarga-ada-aja-alazan-reels-insight',
    ],
  },
  {
    id: 'lazada-7-beauty-wonders',
    brand: 'Lazada',
    title: 'LazBeauty — 7 Beauty Wonders',
    subtitle: 'Multi-category KOL activation — up to 75% off, 26–27 Nov',
    year: '2023',
    sampleIds: [
      'lazada-7bw-brief',
      'lazada-7bw-storyline',
      'lazada-7bw-insight',
      'lazada-7bw-ugc-1',
    ],
  },

  // ── Lencir ───────────────────────────────────────────────────
  {
    id: 'lencir-prebiotic-drink',
    brand: 'Lencir',
    title: 'Prebiotic Drink',
    subtitle: 'KOL + 2nd Anniversary event — lifestyle IG Stories',
    year: '2025',
    sampleIds: [
      'lencir-prebiotic-kol-brief',
      'lencir-prebiotic-kol-brief-direction',
      'lencir-anniversary-event-invite-moodboard',
      'lencir-anniversary-event-invite-dresscode',
      'lencir-probiotic-ig-stories-script-creator',
      'lencir-prebiotic-ugc-1',
    ],
  },

  // ── Lux ──────────────────────────────────────────────────────
  {
    id: 'lux-magical-orchid',
    brand: 'Lux',
    title: 'Magical Orchid',
    subtitle: '"Girly OOTD & The Unexpected Compliment" — IG Reels UGC',
    year: '2025',
    sampleIds: [
      'lux-magical-orchid-ugc',
    ],
  },

  // ── Mediheal ─────────────────────────────────────────────────
  {
    id: 'mediheal-milk-brightening',
    brand: 'Mediheal',
    title: 'Milk Brightening Skincare',
    subtitle: 'Sociolla × Reels + IG Stories — barrier-first K-beauty KOL',
    year: '2023',
    sampleIds: [
      'mediheal-milk-brightening-pr-kit-brief',
      'mediheal-milk-brightening-kol-brief',
      'mediheal-milk-brightening-kol-brief-direction',
      'mediheal-milk-brightening-kol-brief-creator-strategy',
      'mediheal-milk-brightening-kol-brief-creator-script',
      'mediheal-milk-brightening-ig-stories-insight',
      'mediheal-milk-brightening-ugc-1',
      'mediheal-milk-brightening-ugc-2',
      'mediheal-milk-brightening-ugc-3',
    ],
  },

  // ── Moist Diane ──────────────────────────────────────────────
  {
    id: 'moist-diane-extra-hair-fall-launch',
    brand: 'Moist Diane',
    title: 'Extra Hair Fall Control — Product Launch Event',
    subtitle: 'Atrium PIM I · 5 Nov 2022 · Event runner · ~137K IG Stories reach',
    year: '2022',
    sampleIds: [
      'moist-diane-extra-hair-fall-event-rundown',
      'moist-diane-extra-hair-fall-event-invitation',
      'moist-diane-extra-hair-fall-igs-insight',
    ],
  },

  // ── Luxcrime ─────────────────────────────────────────────────
  {
    id: 'luxcrime-glass-tinted-lip-balm',
    brand: 'Luxcrime',
    title: 'Glass Tinted Lip Balm',
    subtitle: 'Multi-platform KOL — swatch-first soft-sell launch',
    year: '2024',
    sampleIds: [
      'luxcrime-glass-tinted-lip-balm-kol-brief',
    ],
  },
  {
    id: 'luxcrime-harley-quinn',
    brand: 'Luxcrime',
    title: 'Harley Quinn Limited Edition Collection',
    subtitle: 'Multi-platform KOL — DC collab launch, 3-product tutorial & FOMO angles',
    year: '2024',
    sampleIds: [
      'luxcrime-harley-quinn-kol-brief',
      'luxcrime-harley-quinn-ugc',
    ],
  },
  {
    id: 'luxcrime-hydralight-concealer',
    brand: 'Luxcrime',
    title: 'Instant Cover Hydralight Concealer',
    subtitle: 'Multi-platform KOL — Everyday Favorite & Dupe angles',
    year: '2024',
    sampleIds: [
      'luxcrime-hydralight-concealer-kol-brief',
      'luxcrime-hydralight-concealer-ugc',
    ],
  },
  {
    id: 'luxcrime-shine-addict-lip-vinyl',
    brand: 'Luxcrime',
    title: 'Shine Addict Lip Vinyl',
    subtitle: 'Instagram KOL activation — transfer-proof lip vinyl launch',
    year: '2024',
    sampleIds: [
      'luxcrime-shine-addict-lip-vinyl-kol-brief',
      'luxcrime-shine-addict-lip-vinyl-ugc',
    ],
  },

  // ── TIRTIR ───────────────────────────────────────────────────
  {
    id: 'tirtir-mask-fit-red-cushion',
    brand: 'TIRTIR',
    title: 'Mask Fit Red Cushion',
    subtitle: 'KOL IG Reels — poreless finish cushion, 17C–37N shade range, gifting activation',
    year: '2024',
    sampleIds: [
      'tirtir-mask-fit-red-cushion-brief',
      'tirtir-crystal-mesh-cushion-shade-chart',
      'tirtir-mask-fit-red-cushion-insight-1',
      'tirtir-mask-fit-red-cushion-insight-2',
      'tirtir-mask-fit-red-cushion-insight-3',
      'tirtir-mask-fit-red-cushion-ugc-1',
      'tirtir-mask-fit-red-cushion-ugc-2',
      'tirtir-lip-shade-feed-post',
    ],
  },

  // ── L'Oréal ──────────────────────────────────────────────────
  {
    id: 'loreal-le-matte-limited-shades-igs',
    brand: "L'Oréal",
    title: 'Infallible Matte Resistance — Limited Shades IG Stories',
    subtitle: 'KOL IG Stories — Shade 105 ombre, conversational review format, Shopee Super Brand Day, #OneBoldSwipe',
    year: '2024',
    sampleIds: [
      'loreal-le-matte-limited-shades-igs-storyline',
      'loreal-le-matte-limited-shades-igs-ugc',
    ],
  },
  {
    id: 'loreal-le-matte-limited-shades',
    brand: "L'Oréal",
    title: 'Infallible Matte Resistance — Limited Shades Ombre',
    subtitle: 'KOL IG Reels — Limited Shade 105 ombre technique, Shopee Super Brand Day, #OneBoldSwipe, Feb 2024',
    year: '2024',
    sampleIds: [
      'loreal-le-matte-limited-shades-kol-brief',
      'loreal-le-matte-limited-shades-storyline',
      'loreal-le-matte-limited-shades-ugc',
    ],
  },
  {
    id: 'loreal-le-matte-resistance',
    brand: "L'Oréal",
    title: 'Le Matte Resistance',
    subtitle: 'KOL IG Stories — 16H liquid lipstick, #ONEBOLDSWIPE, 8 shades, Shopee Payday activation',
    year: '2023',
    sampleIds: [
      'loreal-le-matte-resistance-open-brief',
      'loreal-le-matte-resistance-ugc',
    ],
  },
  {
    id: 'loreal-uv-serum',
    brand: "L'Oréal",
    title: 'UV Defender Sun-Repair Serum',
    subtitle: 'KOL IG Stories — 2-in-1 serum sunscreen launch, SPF50+ PA++++, Shopee activation',
    year: '2023',
    sampleIds: [
      'loreal-uv-serum-open-brief',
      'loreal-uv-serum-insight',
      'loreal-uv-serum-ugc',
    ],
  },

  // ── Maybelline ───────────────────────────────────────────────
  {
    id: 'maybelline-sunkisser',
    brand: 'Maybelline',
    title: 'Sunkisser Blush & Highlighter',
    subtitle: 'Creator UGC — sun-kissed glow activation',
    year: '2024',
    sampleIds: [
      'maybelline-sunkisser-ugc-1',
      'maybelline-sunkisser-ugc-2',
    ],
  },
  {
    id: 'maybelline-ssvi-sauce',
    brand: 'Maybelline',
    title: 'Superstay Vinyl Ink Sauce Edition',
    subtitle: 'TikTok KOL — mukbang torture-test concept, 5-shade limited edition',
    year: '2024',
    sampleIds: [
      'maybelline-music-2022-curation',
      'maybelline-ssvi-sauce-edit-proof',
      'maybelline-ssvi-sauce-ref-storyline',
      'maybelline-ssvi-sauce-shade-food-match',
      'maybelline-ssvi-sauce-storyline',
      'maybelline-ssvi-sauce-ugc',
    ],
  },
  {
    id: 'maybelline-sky-high-cosmic-black',
    brand: 'Maybelline',
    title: 'Sky High Cosmic Black Easy Wash Mascara',
    subtitle: '"Swipe Up Swipe Down" — extra black/long/thick, removes with warm water',
    year: '2024',
    sampleIds: [
      'maybelline-sky-high-cosmic-black-brief',
      'maybelline-sky-high-cosmic-black-insight',
      'maybelline-sky-high-cosmic-black-ugc-1',
      'maybelline-sky-high-cosmic-black-ugc-2',
    ],
  },

  // ── Trueve ───────────────────────────────────────────────────
  {
    id: 'trueve-niacinamax',
    brand: 'Trueve',
    title: 'Niacinamax™ Series',
    subtitle: 'KOL IG Stories — dark spot 3-product system launch, 27K+ views',
    year: '2024',
    sampleIds: [
      'trueve-niacinamax-kol-brief',
      'trueve-niacinamax-tiktok-storyline',
      'trueve-niacinamax-igs-insight',
      'trueve-niacinamax-ugc-1',
      'trueve-niacinamax-ugc-2',
      'trueve-niacinamax-ugc-3',
    ],
  },

  // ── Ariul ────────────────────────────────────────────────────
  {
    id: 'ariul-7days-mask-duo',
    brand: 'Ariul',
    title: '7Days Mask Duo',
    subtitle: 'KOL activation — Duo Power night care, Acne Care & Brightening variants',
    year: '2024',
    sampleIds: [
      'ariul-7days-mask-duo-kol-brief',
    ],
  },
  {
    id: 'ariul-7days-serum',
    brand: 'Ariul',
    title: '7Days Serum',
    subtitle: 'KOL activation — K-Dermatologist formulated, 3 variants',
    year: '2024',
    sampleIds: [
      'ariul-7days-serum-kol-brief',
    ],
  },

  // ── Azarine ──────────────────────────────────────────────────
  {
    id: 'azarine-barrier-moisturizer-series',
    brand: 'Azarine',
    title: 'Barrier Moisturizer Series — IG Story Review',
    subtitle: '"Pertolongan pertama kulit breakout" · 3 variants · MossCellTec™ No.1 · 31.8K reach · 764 link clicks · local pride · #InstantMoist',
    year: '2023',
    sampleIds: [
      'azarine-barrier-moisturizer-igs-brief',
      'azarine-barrier-moisturizer-insight',
      'azarine-barrier-moisturizer-ugc-1',
      'azarine-barrier-moisturizer-ugc-2',
      'azarine-barrier-moisturizer-ugc-3',
      'azarine-barrier-moisturizer-ugc-4',
    ],
  },
  {
    id: 'azarine-sun-care-igs',
    brand: 'Azarine',
    title: 'Sun Care Series — IG Story Review',
    subtitle: '"Masih Jadi Sunscreen Ternyaman Andalan Aku!" · Hydrasoothe Gel SPF45 + Ceraspray SPF50 · 26.9K reach · 136 link clicks · #JuaranyaSunscreen',
    year: '2022',
    sampleIds: [
      'azarine-sun-care-igs-brief',
      'azarine-sun-care-insight',
      'azarine-sun-care-ugc-1',
    ],
  },

  {
    id: 'azarine-twc-porefect-powder',
    brand: 'Azarine',
    title: "It's So Porefect Powder Foundation — TikTok Brand Day Launch",
    subtitle: '"Bedak anti dempul, porefect filter banget!" · 6 shades · Squalane + Ceramide · Instant Pore Blurring · 50% launch discount · August 2024',
    year: '2024',
    sampleIds: [
      'azarine-twc-igs-brief',
      'azarine-twc-ugc-1',
    ],
  },

  {
    id: 'azarine-shopee-super-brand-day',
    brand: 'Azarine',
    title: 'Shopee × Azarine Super Brand Day',
    subtitle: '"No. 1 Juaranya Sunscreen Di Indonesia" · Hydrasoothe Gel SPF45 + Ceraspray SPF50 · Dyson Airwrap giveaway · cashback up to 100K · 4-6 Desember · @shopee_id',
    year: '2023',
    sampleIds: [
      'azarine-shopee-sbd-brief',
      'azarine-shopee-sbd-ugc-1',
    ],
    collabBrands: ['Shopee'],
  },

  {
    id: 'azarine-hydrasoothe-size-upgrade',
    brand: 'Azarine',
    title: 'Hydrasoothe Sunscreen Gel — New Size Launch',
    subtitle: '"Juaranya Sunscreen Gel Terlegend" · 100ml + Extra 10ml FREE · 70x pemakaian · Rp115K · UVCAM Test · #SPFMaksimal · ft. Sandy Kristian (Clash of Champions)',
    year: '2024',
    sampleIds: [
      'azarine-hydrasoothe-upgrade-igs-brief',
      'azarine-hydrasoothe-upgrade-ugc-1',
    ],
  },

  {
    id: 'azarine-ceraspray-sunscreen',
    brand: 'Azarine',
    title: 'HydraCool Ceraspray Sunscreen SPF50',
    subtitle: '"No. 1 Sunscreen di Indonesia" · Re-apply Sat-set Anti Ribet · Fine Mist Nozzle · Cooling Sensation · Collagen Water + 7x Ceramide + CICA · Rp65K · ft. Lee Minho',
    year: '2024',
    sampleIds: [
      'azarine-ceraspray-igs-brief',
      'azarine-ceraspray-ugc-1',
      'azarine-ceraspray-ugc-2',
      'azarine-ceraspray-ugc-3',
      'azarine-ceraspray-ugc-4',
    ],
  },

  {
    id: 'azarine-lip-velvet-99',
    brand: 'Azarine',
    title: 'Velvety Lippie Cream — 9.9 Promo',
    subtitle: '"Affordable, ga lengket, super nyaman dipakai" · 8 shades · Hyaluronic Acid + Vit E + Niacinamide · 26.8K reach · 702 link clicks · 47 sticker taps',
    year: '2023',
    sampleIds: [
      'azarine-lip-velvet-igs-brief',
      'azarine-lip-velvet-insight',
      'azarine-lip-velvet-ugc-1',
      'azarine-lip-velvet-ugc-2',
      'azarine-lip-velvet-ugc-3',
      'azarine-lip-velvet-ugc-4',
      'azarine-lip-velvet-anniversary-ugc',
    ],
  },

  {
    id: 'azarine-red-velvet-lazada',
    brand: 'Azarine',
    title: 'Red Velvet × Lazada — Exclusive Makeup Collection',
    subtitle: '"Asli secantik itu" "Makeupnya Red Velvet" · Blush On + Bronzer + Highlighter + Eyeshadow + Brow-cara · 21.1K reach · 630 link clicks · "Unleash Your Facetive On!" · Lazada exclusive · bundle up to 50% off',
    year: '2023',
    sampleIds: [
      'azarine-red-velvet-igs-brief',
      'azarine-red-velvet-insight',
      'azarine-red-velvet-ugc-1',
      'azarine-red-velvet-ugc-2',
      'azarine-red-velvet-ugc-3',
    ],
    collabBrands: ['Lazada'],
  },

  {
    id: 'azarine-minions-lippiecable',
    brand: 'Azarine',
    title: 'Azarine × Minions — Lippiecable Balm Series',
    subtitle: '"Stay Lippicable, Bye Chapped Lips!" · Limited edition Minions packaging · 4 shades: Banana Jelly + Caramel Candy + Apple Toffee + Pinky Gummy · Shea Butter + Hyaluronic Acid + 3 Natural Oils · 8 jam Instant Moisturizing · UV Filter · Start from Rp50K · 01–05 Juli 2024',
    year: '2024',
    sampleIds: [
      'azarine-minions-igs-brief',
      'azarine-minions-ugc-1',
    ],
  },

  {
    id: 'azarine-beauty-glamfest',
    brand: 'Azarine',
    title: 'Azarine Beauty Glamfest — 11.11 Sale Campaign',
    subtitle: '"Azarine lagi adain Beauty Glamfest!" · Festival sale November · Discount up to 70% + free GWP · Buy 1 get 1 Lip Velvet Rp59K · Buy TWC free eyeliner Rp75K · Buy eyeshadow gratis liptint Rp65K · IGS Tap Link · 9–11 November 2024',
    year: '2024',
    sampleIds: [
      'azarine-glamfest-igs-brief',
      'azarine-glamfest-insight',
      'azarine-glamfest-ugc-1',
    ],
  },

  {
    id: 'azarine-glow-revolution',
    brand: 'Azarine',
    title: 'Azarine Glow Revolution Series — "The Secret of Glowing Skin"',
    subtitle: 'Full Vitamin C brightening line · Brightening Glow Cleanser + C|White Multi-Acids Toner + Brightening C-Glow Serum + Supreme Glow Moisturizer (NEW) + Hydramax-C Sunscreen Serum SPF50 PA++++ · Symradiance® 399 + Niacinamide + MossCellTec™ No.1 · Instant Hydration 72 hours · Blue Light Protection',
    year: '2024',
    sampleIds: [
      'azarine-glow-revolution-brief',
      'azarine-glow-revolution-pk',
      'azarine-glow-revolution-ugc-1',
    ],
  },

  {
    id: 'azarine-birthday-wish',
    brand: 'Azarine',
    title: 'Special Birthday Wish — Azarine Brand Owner',
    subtitle: 'Personal birthday video for Azarine brand owner · creator-to-brand relationship content · authentic bond beyond campaigns · shows depth of long-term brand partnership',
    year: '2024',
    sampleIds: [
      'azarine-birthday-wish-video',
    ],
  },

  {
    id: 'azarine-ceraspray-reels-ss',
    brand: 'Azarine',
    title: 'Azarine HydraCool Ceraspray — IG Reels + Story Campaign',
    subtitle: 'IG Reels + IG Story dual-format campaign · HydraCool Ceraspray Sunscreen SPF50 PA+++ · Re-apply Sat-set Anti Ribet · Collagen Water + 7× Ceramide + CICA',
    year: '2024',
    sampleIds: [
      'azarine-ceraspray-reels-ss-brief',
    ],
  },

  {
    id: 'azarine-tinted-lippie-cake',
    brand: 'Azarine',
    title: 'Azarine Tinted Lippie Cake — Campaign',
    subtitle: 'KOL campaign brief for Azarine Tinted Lippie Cake · tinted lip product with buildable colour · Azarine Makeup Series',
    year: '2024',
    sampleIds: [
      'azarine-tinted-lippie-cake-brief',
    ],
  },

  // ── Spotify ──────────────────────────────────────────────────
  {
    id: 'spotify-inispotifyaku',
    brand: 'Spotify',
    title: '#InisSpotifyAku — IG Stories',
    subtitle: 'KOL IG Stories — playlist sharing campaign, 55K views · 49K accounts reached · 13 sticker taps @spotifyid · #inispotifyaku',
    year: '2024',
    sampleIds: [
      'spotify-inispotifyaku-brief',
      'spotify-inispotifyaku-insight',
      'spotify-inispotifyaku-ugc-1',
      'spotify-inispotifyaku-ugc-2',
    ],
  },

  // ── Sushiro ──────────────────────────────────────────────────
  {
    id: 'sushiro-grand-menu',
    brand: 'Sushiro',
    title: 'Renewal Grand Menu',
    subtitle: 'KOL IG Reels — 30+ new menu items, "Discover Sushi The Sushiro Way", 177K views · 116K accounts reached',
    year: '2025',
    sampleIds: [
      'sushiro-grand-menu-brief',
      'sushiro-grand-menu-insight',
      'sushiro-grand-menu-ugc',
    ],
  },
  {
    id: 'sushiro-kani-matsuri',
    brand: 'Sushiro',
    title: 'Kani Matsuri — SUSHIRO Hack',
    subtitle: 'KOL IG Reels — seasonal snow crab menu, 106K views · 68K accounts reached',
    year: '2024',
    sampleIds: [
      'sushiro-kol-brief',
      'sushiro-kani-matsuri-insight',
      'sushiro-kani-matsuri-ugc',
    ],
  },
  {
    id: 'sushiro-dakko-merch',
    brand: 'Sushiro',
    title: 'Dakko Sushi Merchandise',
    subtitle: 'KOL IG Reels — collectible merch launch, Ebi Usagi & Ikura Panda characters, 79K+ views',
    year: '2024',
    sampleIds: [
      'sushiro-dakko-goods-poster',
      'sushiro-dakko-merch-insight',
      'sushiro-dakko-merch-ugc',
    ],
  },

  // ── Milux.co ─────────────────────────────────────────────────
  {
    id: 'milux-co-creator-collab',
    brand: 'Milux.co',
    title: 'Fashion Brand Creator Collaboration',
    subtitle: 'Indonesian fashion — creator sourcing & UGC',
    year: '2025',
    sampleIds: ['milux-co-creator-outreach', 'milux-co-ugc'],
  },

  // ── NPURE ────────────────────────────────────────────────────
  {
    id: 'npure-power-series-npd',
    brand: 'NPURE',
    title: 'Power Series NPD Launch — Primer + Powder',
    subtitle: '"Make Up for Healthy Skin" · 5x Power Cover · Skincare-Infused CICA + Salicylic Acid · 5 shades · #NPUREPOWERCOVER',
    year: '2025',
    sampleIds: [
      'npure-power-series-npd-brief',
      'npure-home-gym-product-visual',
      'npure-holiday-package-social',
      'npure-holiday-feed-post',
      'npure-social-media-feed-post',
      'npure-power-series-ugc-1',
      'npure-power-series-ugc-2',
      'npure-power-series-ugc-3',
    ],
  },

  // ── NUKKA ────────────────────────────────────────────────────
  {
    id: 'nukka-homewear',
    brand: 'NUKKA',
    title: 'Homewear Collection',
    subtitle: 'Fashion & lifestyle — creator UGC',
    year: '2025',
    sampleIds: ['nukka-homewear-ugc-reel-1', 'nukka-homewear-ugc-reel-2'],
  },

  // ── NVMEE ────────────────────────────────────────────────────
  // ── Nuface ───────────────────────────────────────────────────
  {
    id: 'nuface-velvet-love-matte',
    brand: 'Nuface',
    title: 'Velvet Love Matte',
    subtitle: '"My First Love" — 6-shade lipstick IG Stories KOL',
    year: '2025',
    sampleIds: [
      'nuface-lip-velvet-kol-brief',
      'nuface-lip-velvet-kol-brief-pk',
      'nuface-lip-velvet-kol-brief-direction',
      'nuface-lip-velvet-kol-brief-wardrobe',
      'nuface-lip-velvet-kol-brief-creator',
      'nuface-lip-velvet-igs-script-creator',
      'nuface-lip-velvet-ig-stories-insight',
      'nuface-lip-velvet-ugc-1',
      'nuface-lip-velvet-ugc-2',
      'nuface-lip-velvet-ugc-3',
    ],
  },

  // ── Nutrilon Royal ───────────────────────────────────────────
  {
    id: 'nutrilon-royal-winners-squad-hongkong',
    brand: 'Nutrilon Royal',
    title: "Winner's Squad — Hong Kong Adventure",
    subtitle: 'Klik Indomaret stamp collection — Reels + Live Shopping',
    year: '2025',
    sampleIds: [
      'nutrilon-royal-winners-squad-hongkong-brief',
      'nutrilon-royal-wardrobe-blue-blazer-white',
      'nutrilon-royal-klik-indomaret-video-concept-direction',
      'nutrilon-royal-klik-indomaret-video-concept-storyboard',
      'nutrilon-royal-winners-squad-hongkong-brief-creator-strategy',
      'nutrilon-royal-klik-indomaret-video-concept-creator',
    ],
  },
  {
    id: 'nutrilon-royal-partipost-science-camp',
    brand: 'Nutrilon Royal',
    title: 'Partipost — Science Camp Singapore',
    subtitle: 'Royal Blue wardrobe direction brief',
    year: '2025',
    sampleIds: ['nutrilon-royal-partipost-science-camp-brief', 'nutrilon-royal-wardrobe-light-blue-cardigan'],
  },

  // ── Nuudo ────────────────────────────────────────────────────
  {
    id: 'nuudo-brand-profile-activation',
    brand: 'Nuudo',
    title: 'Brand Profile & Creator Brief',
    subtitle: 'Plant-based baby & kid skincare — creator onboarding',
    year: '2024',
    sampleIds: ['nuudo-brand-profile', 'nuudo-brand-profile-creator'],
  },

  // ── OWNSKIN ──────────────────────────────────────────────────
  {
    id: 'ownskin-gentle-antiperspirant',
    brand: 'OWNSKIN',
    title: 'GENTLE Active Guard Antiperspirant',
    subtitle: 'IG Stories — 562 link clicks creator activation',
    year: '2025',
    sampleIds: ['ownskin-gentle-product-knowledge', 'ownskin-gentle-product-knowledge-creator', 'ownskin-instagram-stories-insight', 'ownskin-gentle-brief-astari-riri', 'ownskin-gentle-storyline', 'ownskin-gentle-ugc-1'],
  },

  // ── Paxmoly ──────────────────────────────────────────────────
  {
    id: 'paxmoly-brightening-tone-up',
    brand: 'Paxmoly',
    title: 'Pearl Brightening Tone Up Cream',
    subtitle: 'IG Stories endorsement — bare-face before/after, Niacinamide + pearl powder, 3 published UGC',
    year: '2025',
    sampleIds: [
      'paxmoly-brightening-tone-up-cream-brief',
      'paxmoly-brightening-tone-up-cream-brief-direction',
      'paxmoly-brightening-tone-up-igs-ugc-1',
      'paxmoly-brightening-tone-up-igs-ugc-2',
      'paxmoly-brightening-tone-up-igs-ugc-3',
    ],
  },


  // ── Pepsodent ────────────────────────────────────────────────
  {
    id: 'pepsodent-sme-2023',
    brand: 'Pepsodent',
    title: 'Sensitive Mineral Expert — H2 2023 SAT',
    subtitle: '1x IG Reels on @alfamart (3.3M) · #100PersenYakinBebasNgilu · Unilever Studio',
    year: '2023',
    sampleIds: [
      'pepsodent-sme-kol-brief',
    ],
  },
  {
    id: 'pepsodent-rojo-festive-2023',
    brand: 'Pepsodent',
    title: 'Pepsodent — Rojo Festive 2023',
    subtitle: 'Ramadan — "Senyum Indah, Siap Silaturahmi" · Plus Whitening Complete 8',
    year: '2023',
    sampleIds: [
      'pepsodent-rojo-festive-brief',
      'pepsodent-rojo-festive-insight',
      'pepsodent-rojo-festive-ugc-1',
    ],
  },

  // ── Pond's ───────────────────────────────────────────────────
  {
    id: 'ponds-guardian-shopee-live',
    brand: "Pond's",
    title: 'Guardian × Shopee Live',
    subtitle: '"Skin Regime & Skinvestment" — guest host activation',
    year: '2023',
    sampleIds: [
      'ponds-guardian-live-ig-stories-insight',
      'ponds-guardian-live-ig-stories-insight-engagement',
      'ponds-guardian-live-event-post',
    ],
    collabBrands: ['Guardian', 'Shopee'],
  },
  {
    id: 'ponds-uv-miracle-sunscreen',
    brand: "Pond's",
    title: 'UV Miracle Sunscreen',
    subtitle: '"Feel It To Love It" — 160K views YouTube Shorts creator',
    year: '2025',
    sampleIds: [
      'ponds-uv-miracle-brief',
      'ponds-uv-miracle-brief-2',
      'ponds-uv-miracle-brief-direction',
      'ponds-uv-miracle-storyline',
      'ponds-uv-miracle-reels-script-creator',
      'ponds-uv-serum-ugc-photo',
      'ponds-uv-miracle-youtube-shorts-insight',
      'ponds-uv-miracle-shorts-insight-2',
      'ponds-uv-miracle-ugc-1',
    ],
  },

  // ── Pureco ───────────────────────────────────────────────────
  {
    id: 'pureco-daily-home-detergent',
    brand: 'Pureco',
    title: 'Daily Home Detergent',
    subtitle: '"Unexpected Product Discovery" — IG Story authentic review',
    year: '2024',
    sampleIds: [
      'pureco-daily-home-detergent-igs-script',
      'pureco-brand-profile',
      'pureco-daily-home-detergent-igs-script-direction',
      'pureco-brand-profile-creator',
      'pureco-daily-home-detergent-igs-script-creator',
      'pureco-daily-home-detergent-igs-ugc',
    ],
  },

  // ── Putih by Dentist ─────────────────────────────────────────
  {
    id: 'putih-by-dentist-sws',
    brand: 'Putih by Dentist',
    title: 'Signature Whitening Strips (SWS)',
    subtitle: 'Day 1 → Day 8 smile ruler transformation · PAP formula · #GigiPutihAntiRibet',
    year: '2024',
    sampleIds: [
      'putih-by-dentist-sws-prod-guide',
      'putih-by-dentist-sws-thumbnail',
      'putih-by-dentist-sws-ugc-1',
      'putih-by-dentist-sws-ugc-2',
    ],
  },

  // ── Rosé All Day ─────────────────────────────────────────────
  {
    id: 'roseallday-new-shades-concealer',
    brand: 'Rosé All Day',
    title: 'The Realest Lightweight Concealer',
    subtitle: '3 new shades launch — IG Stories KOL activation',
    year: '2024',
    sampleIds: [
      'roseallday-new-shades-concealer-brief',
      'roseallday-new-shades-concealer-brief-direction',
      'roseallday-poof-product-graphic',
      'roseallday-new-shades-concealer-brief-visual',
      'roseallday-instagram-stories-insight',
      'roseallday-new-shades-concealer-ugc-1',
      'roseallday-new-shades-concealer-ugc-2',
    ],
  },

  // ── Rovve ────────────────────────────────────────────────────
  {
    id: 'rovve-brightening-barrier-serum',
    brand: 'Rovve',
    title: 'Brightening Barrier Repair Moisture Serum',
    subtitle: '#BrightBeautifully — creator product knowledge',
    year: '2025',
    sampleIds: ['rovve-brightening-serum-product-knowledge', 'rovve-brightening-serum-product-knowledge-creator', 'rovve-brightening-serum-ugc-1'],
  },

  // ── SH-RD ────────────────────────────────────────────────────
  {
    id: 'sh-rd-protein-cream',
    brand: 'SH-RD',
    title: 'Protein Cream',
    subtitle: 'Hair Vitamin & Heat Protectant — creator content brief',
    year: '2022',
    sampleIds: ['sh-rd-protein-cream-brief', 'sh-rd-protein-cream-brief-direction', 'sh-rd-protein-cream-ugc-1', 'sh-rd-protein-cream-ugc-2'],
  },

  // ── Safi ─────────────────────────────────────────────────────
  {
    id: 'safi-age-defy-3x-retinoids',
    brand: 'Safi',
    title: 'Age Defy 3x Advanced Retinoids',
    subtitle: 'Japan travel skincare — 729K views IG Reels',
    year: '2025',
    sampleIds: [
      'safi-age-defy-retinoid-kol-brief',
      'safi-age-defy-reels-script',
      'safi-age-defy-reels-script-direction',
      'safi-age-defy-retinoid-kol-brief-direction',
      'safi-age-defy-wardrobe-white-vest',
      'safi-age-defy-retinoid-kol-brief-wardrobe',
      'safi-age-defy-reels-script-creator',
      'safi-age-defy-retinoid-ugc',
      'safi-age-defy-reel-insight',
    ],
  },

  // ── Scarlett ─────────────────────────────────────────────────
  {
    id: 'scarlett-facial-wash',
    brand: 'Scarlett',
    title: 'Facial Wash',
    subtitle: '"Too Much Nggak Sih?" — GRWM comedic UGC Reels',
    year: '2025',
    sampleIds: ['scarlett-facial-wash-ugc'],
  },

  // ── Sculpt Skin ──────────────────────────────────────────────
  {
    id: 'sculpt-skin-brightening-underarm',
    brand: 'Sculpt Skin',
    title: "She's Spotless — Brightening Underarm Cream",
    subtitle: '"Penemuan teraneh" IG Story — 1,894 link clicks',
    year: '2025',
    sampleIds: [
      'sculpt-skin-brightening-underarm-brief',
      'sculpt-skin-brightening-underarm-brief-sourcing',
      'sculpt-skin-brightening-underarm-igs-script-direction',
      'sculpt-skin-aries-waist-trainer-product',
      'sculpt-skin-brightening-underarm-igs-script-creator',
      'sculpt-skin-brightening-underarm-ugc',
      'sculpt-skin-ig-stories-insight',
    ],
  },

  // ── Secondate × Xexymix ──────────────────────────────────────
  {
    id: 'secondate-xexymix-padel-event',
    brand: 'Secondate × Xexymix',
    title: 'Playdate Padel Event',
    subtitle: 'KOL catalogue & wardrobe direction for event activation',
    year: '2024',
    sampleIds: [
      'secondate-xexymix-padel-kol-catalogue',
      'secondate-xexymix-padel-kol-catalogue-moodboard',
      'secondate-xexymix-padel-kol-catalogue-wardrobe',
    ],
  },

  // ── Senus ────────────────────────────────────────────────────
  {
    id: 'senus-instacurl',
    brand: 'Senus',
    title: 'InstaCurl Automatic Styler',
    subtitle: '"SIAPA TUH YANG BILANG?!" confidence-flip creator UGC',
    year: '2025',
    sampleIds: [
      'senus-instacurl-brief',
      'senus-instacurl-product-visual',
      'senus-instacurl-ugc-reel',
    ],
  },

  // ── Skintific ────────────────────────────────────────────────
  {
    id: 'skintific-pdrn-moisturizer',
    brand: 'Skintific',
    title: 'PDRN Moisturizer',
    subtitle: 'Clinic-alternative hook — "Takut Klinik" IG Reels',
    year: '2025',
    sampleIds: [
      'skintific-pdrn-moisturizer-jan-brief',
      'skintific-pdrn-product-knowledge',
      'skintific-pdrn-moisturizer-jan-brief-direction',
      'skintific-pdrn-moisturizer-case-study',
      'storyline-skintific-pdrn-moisturizer',
      'storyline-skintific-pdrn-moisturizer-creator',
      'skintific-pdrn-moisturizer-ugc-reel',
    ],
  },
  {
    id: 'skintific-aha-bha-pha-pads',
    brand: 'Skintific',
    title: 'AHA BHA PHA Exfoliating Pads',
    subtitle: '"WARNING⚠️ Jangan Jijiq" — gross-out curiosity hook',
    year: '2025',
    sampleIds: [
      'skintific-aha-bha-pha-pads-case-study',
      'storyline-skintific-aha-bha-pha-pads',
      'storyline-skintific-aha-bha-pha-pads-creator',
      'skintific-aha-bha-pha-pads-ugc-reel',
      'skintific-aha-bha-pha-pads-expo-ugc-add-1',
    ],
  },
  {
    id: 'skintific-peeling-solution',
    brand: 'Skintific',
    title: 'Peeling Solution',
    subtitle: '"Ga Seseram Itu" reaction stitch — objection-first hook',
    year: '2025',
    sampleIds: [
      'skintific-peeling-solution-brief',
      'skintific-peeling-solution-case-study',
      'skintific-alaska-clay-stick-proof',
      'storyline-skintific-peeling-solution',
      'storyline-skintific-peeling-solution-creator',
      'skintific-peeling-solution-ugc-reel',
    ],
  },

  // ── Sovia Jewelry ────────────────────────────────────────────
  {
    id: 'sovia-jewelry-fashion-ring',
    brand: 'Sovia Jewelry',
    title: 'Fashion Ring — Campaign Branding',
    subtitle: 'IG Stories GRWM · 105,084 views · soft-selling fashion jewelry UGC',
    year: '2024',
    sampleIds: [
      'sovia-jewelry-fashion-ring-brief',
      'sovia-jewelry-fashion-ring-igs-insight',
      'sovia-jewelry-ring-smart-sizer',
    ],
  },

  // ── TRESemmé ─────────────────────────────────────────────────
  {
    id: 'tresemme-keratin-kit-jfw2026',
    brand: 'TRESemmé',
    title: 'Keratin Total Repair Kit × JFW 2026',
    subtitle: '"Recreate Pevita\'s runway hairstyle" — 206K views IG Reels',
    year: '2025',
    sampleIds: [
      'tresemme-keratin-kit-kol-brief',
      'tresemme-keratin-kit-kol-brief-direction',
      'tresemme-keratin-kit-wardrobe',
      'tresemme-keratin-kit-product-visual',
      'tresemme-keratin-kit-reels-storyboard',
      'tresemme-keratin-kit-kol-brief-creator-strategy',
      'tresemme-keratin-kit-reels-script-creator',
      'tresemme-keratin-kit-reels-insight',
    ],
  },
  {
    id: 'tresemme-keratin-smooth-festive',
    brand: 'TRESemmé',
    title: 'Keratin Smooth — Salon Pro Essentials (Festive)',
    subtitle: '"Unstoppable Salon Smooth Hair, No Appointment Needed" — Ramadan 2025',
    year: '2025',
    sampleIds: [
      'tresemme-keratin-smooth-festive-reels-script',
      'tresemme-keratin-smooth-festive-reels-script-creator',
      'tresemme-keratin-smooth-festive-ugc',
    ],
  },

  // ── Teddie Clubs ─────────────────────────────────────────────
  {
    id: 'teddie-clubs-acne-patch-collab',
    brand: 'Teddie Clubs',
    title: 'Special Edition Acne Patch Collab',
    subtitle: 'Revenue share co-brand pitch — TikTok Shop + Shopee launch',
    year: '2025',
    sampleIds: [
      'teddie-clubs-acne-patch-collab-brief',
      'teddie-clubs-acne-patch-collab-negotiations',
      'teddie-clubs-acne-patch-collab-brief-direction',
    ],
  },

  // ── The Originote ────────────────────────────────────────────
  {
    id: 'the-originote-reels-ugc',
    brand: 'The Originote',
    title: 'IG Reels UGC Campaign',
    subtitle: '4-deliverable creator script — affordable skincare',
    year: '2025',
    sampleIds: [
      'the-originote-ugc-1',
      'the-originote-ugc-2',
      'the-originote-ugc-3',
      'the-originote-ugc-4',
    ],
  },

  // ── Tomo Kenko ───────────────────────────────────────────────
  {
    id: 'tomo-kenko-cevita-launch',
    brand: 'Tomo Kenko',
    title: 'Cevita Launch Campaign',
    subtitle: 'Full offline + online launch strategy — event + KOL',
    year: '2025',
    sampleIds: [
      'cevita-tomo-kenko-launch-campaign-strategy',
      'cevita-tomo-kenko-launch-campaign-strategy-sourcing',
      'cevita-tomo-kenko-launch-campaign-brief-direction',
      'cevita-tomo-kenko-launch-campaign-storyboard',
      'cevita-tomo-kenko-launch-campaign-strategy-creator',
    ],
  },


  // ── Paddle Pop ───────────────────────────────────────────────
  {
    id: 'walls-paddlepop-jiggly-jelly',
    brand: 'Paddle Pop',
    title: 'Paddle Pop Jiggly Jelly',
    subtitle: 'Jumbo film × PR Kit launch — Riri & Rei Reels',
    year: '2025',
    sampleIds: [
      'walls-paddlepop-jiggly-jelly-kol-brief',
      'walls-paddlepop-jiggly-jelly-reels-script',
      'walls-paddlepop-jiggly-jelly-ugc',
      'walls-paddlepop-jiggly-jelly-brief-direction',
    ],
  },

  // ── Wonderlux ────────────────────────────────────────────────
  {
    id: 'wonderlux-hair-serum',
    brand: 'Wonderlux',
    title: 'Drop Dead GROWGEOUS! Hair Serum & Scalp Serums',
    subtitle: '"Drop Dead GROWGEOUS!" · Densifying Hair Serum + Set the Oil Free! + Calm It Down! Scalp Serums · Organic Pea Sprout Extract · 86% stimulate hair growth in 8 weeks · 32K reach · 657 link clicks · 175 sticker taps · 100% vegan',
    year: '2023',
    sampleIds: [
      'wonderlux-hair-serum-brief',
      'wonderlux-hair-serum-ugc-1',
      'wonderlux-hair-serum-ugc-2',
      'wonderlux-hair-serum-ugc-3',
      'wonderlux-hair-serum-ugc-4',
    ],
  },

  {
    id: 'wonderlux-shampoo',
    brand: 'Wonderlux',
    title: 'Drop Dead GROWGEOUS! Hair Densifying Shampoo',
    subtitle: '"Baru tau mereka keluarin shampoonya!!" · 3X Formula · Vitaminized Peptide Complex · 68% meningkatkan kelebatan rambut · 0% SLS/SLES · Mild Surfactant · Dermatologist Tested · paired with GROWGEOUS! Serum · promo WONDXRIRI 50% off',
    year: '2024',
    sampleIds: [
      'wonderlux-shampoo-kol-brief',
      'wonderlux-shampoo-ugc-1',
      'wonderlux-shampoo-ugc-2',
      'wonderlux-shampoo-ugc-3',
    ],
  },

  {
    id: 'wonderlux-glambar-teaser',
    brand: 'Wonderlux',
    title: 'Barbie × Wonderlux — Glam Bar Pre-Launch Teaser',
    subtitle: '"In Collaboration with Barbie™" · Pre-launch teaser activation · full Barbie OOTD pink styling · announcing Extra Hold SPRAY SETTER! + HAIR MISTION! × Barbie · Mattel-approved collab · hairstyling experience sent to KOL homes with expert hairstylist',
    year: '2025',
    sampleIds: [
      'wonderlux-glambar-teaser-brief',
      'wonderlux-glambar-teaser-ugc-1',
    ],
  },

  {
    id: 'wonderlux-glambar-barbie',
    brand: 'Wonderlux',
    title: 'Barbie × Wonderlux — Glam Bar',
    subtitle: '"Feels Like Living in a Barbie World" · Extra Hold Spray Setter! + Hair Mistion! Enchanted Floral & Eternal Bloom · hairstyling experience · 12 jam++ hold · 3-in-1 UV/Polusi/Bakteri protection · 6 jam++ luxury fragrance · #BarbiexWonderlux',
    year: '2025',
    sampleIds: [
      'wonderlux-glambar-kol-brief',
      'wonderlux-glambar-ugc-1',
    ],
  },

  {
    id: 'wonderlux-campaign-2',
    brand: 'Wonderlux',
    title: 'Wonderlux — Campaign 2 KOL Brief',
    subtitle: 'Wonderlux Campaign 2 · KOL brief for the second campaign in the Wonderlux hair care series',
    year: '2024',
    sampleIds: [
      'wonderlux-campaign-2-brief',
      'wonderlux-campaign-2-insight',
    ],
  },

  {
    id: 'wonderlux-glass-hair',
    brand: 'Wonderlux',
    title: 'Wonderlux Glass Hair — Campaign',
    subtitle: 'Glass Hair styling campaign · ultra-smooth, high-shine glass hair finish · Wonderlux hair styling product line',
    year: '2025',
    sampleIds: [
      'wonderlux-glass-hair-brief',
    ],
  },

  {
    id: 'azarine-skinprotector-kids',
    brand: 'Azarine',
    title: 'Azarine SkinProtector Kids — Campaign',
    subtitle: 'KOL brief for Azarine SkinProtector Kids · skincare protection product line for children',
    year: '2024',
    sampleIds: [
      'skinprotector-kids-brief',
    ],
  },

  // ── Westcare ─────────────────────────────────────────────────
  {
    id: 'westcare-invisible-uv-protector',
    brand: 'Westcare',
    title: 'Invisible UV Protector SPF 45+++',
    subtitle: 'Campaign brief & creator direction',
    year: '2022',
    sampleIds: ['westcare-sunscreen-brief', 'westcare-sunscreen-brief-direction'],
  },

  // ── dr. Belle ────────────────────────────────────────────────
  {
    id: 'drbelle-wrinkle-expert',
    brand: 'dr. Belle',
    title: '#WrinkleExpert',
    subtitle: 'PicoSure Pro & Fotona 4D — 289K views viral treatment Reels',
    year: '2024',
    sampleIds: [
      'drbelle-wrinkle-expert-kol-brief',
      'drbelle-wrinkle-expert-kol-brief-direction',
      'drbelle-wrinkle-expert-kol-brief-wardrobe',
      'drbelle-wrinkle-expert-kol-brief-visual',
      'drbelle-picosure-ig-reels-script-direction',
      'drbelle-picosure-ig-reels-script-creator',
      'drbelle-reels-insight',
      'drbelle-wrinkle-expert-ugc-1',
      'drbelle-wrinkle-expert-ugc-add-1',
    ],
  },

  // ── dörskin ──────────────────────────────────────────────────
  {
    id: 'dorskin-matcha-glow-dream-mask',
    brand: 'dörskin',
    title: 'Matcha Glow Dream Mask',
    subtitle: 'Soft-sell IG Stories — 331 @dorskin_id sticker taps',
    year: '2022',
    sampleIds: [
      'dorskin-matcha-glow-ig-stories-brief',
      'dorskin-matcha-glow-product-knowledge',
      'dorskin-matcha-glow-product-knowledge-image',
      'dorskin-matcha-glow-ig-stories-brief-direction',
      'dorskin-matcha-glow-product-knowledge-creator',
      'dorskin-matcha-glow-ig-stories-creator-script',
      'dorskin-instagram-stories-insight',
      'dorskin-matcha-glow-insight',
      'dorskin-matcha-glow-ugc-1',
      'dorskin-matcha-glow-ugc-2',
    ],
  },

  // ── Yellow Fit Kitchen ───────────────────────────────────────
  {
    id: 'yellowfit-mega-weekend-special-month',
    brand: 'Yellow Fit Kitchen',
    title: 'Mega Weekend — September Special Month',
    subtitle: 'IG Stories gimmick — delivery unboxing + legendary menu comeback after 5 years',
    year: '2022',
    sampleIds: [
      'yellowfit-mega-weekend-igs-brief',
      'yellowfit-mega-weekend-special-menu',
      'yellowfit-mega-weekend-special-menu-campaigns',
      'yellowfit-mega-weekend-igs-ugc',
    ],
  },

  {
    id: 'yellowfit-indonesia-signature-special-month',
    brand: 'Yellow Fit Kitchen',
    title: 'Special Month Oktober — Indonesia Signature Menu',
    subtitle: 'IG Stories food review — 3-slide authentic tasting campaign, legendary menu comeback',
    year: '2023',
    sampleIds: [
      'yellowfit-indonesia-signature-igs-brief',
      'yellowfit-indonesia-signature-igs-ugc',
    ],
  },

  {
    id: 'yellowfit-npure-healthy-skin-package',
    brand: 'Yellow Fit Kitchen',
    title: "Yellow Fit Kitchen × N'Pure — Healthy Skin Package",
    subtitle: '"Collab of the year" — diet catering × skincare · December, free CICA Acne Clear Pad',
    year: '2023',
    sampleIds: [
      'yellowfit-npure-healthy-skin-brief',
      'yellowfit-npure-healthy-skin-igs-ugc',
    ],
    collabBrands: ['NPURE'],
  },

  // ── Sea Makeup ───────────────────────────────────────────────
  {
    id: 'sea-makeup-twc',
    brand: 'Sea Makeup',
    title: 'Sea Makeup — Two Way Cake Campaign',
    subtitle: 'IG Story brief · shade swatch · creator activation',
    year: '2024',
    sampleIds: [
      'sea-makeup-twc-brief',
      'sea-makeup-twc-insight',
      'sea-makeup-twc-ugc-swatch',
      'sea-makeup-twc-ugc-1',
      'sea-makeup-twc-ugc-2',
      'sea-makeup-twc-ugc-3',
    ],
  },
  {
    id: 'sea-makeup-tinted-lip-balm',
    brand: 'Sea Makeup',
    title: 'Sea Makeup — Tinted Lip Balm Campaign',
    subtitle: 'IG Story brief · insight · creator activation',
    year: '2024',
    sampleIds: [
      'sea-makeup-tinted-lip-balm-brief',
      'sea-makeup-tinted-lip-balm-insight',
      'sea-makeup-tinted-lip-balm-ugc-1',
      'sea-makeup-tinted-lip-balm-ugc-2',
      'sea-makeup-tinted-lip-balm-ugc-3',
    ],
  },
  {
    id: 'sea-makeup-setting-spray',
    brand: 'Sea Makeup',
    title: 'Sea Makeup — Setting Spray Campaign',
    subtitle: '"Drench technique" — matte, long-lasting, 2-in-1 primer',
    year: '2024',
    sampleIds: [
      'sea-makeup-setting-spray-brief',
      'sea-makeup-setting-spray-insight',
      'sea-makeup-setting-spray-ugc-1',
      'sea-makeup-setting-spray-ugc-2',
      'sea-makeup-setting-spray-ugc-3',
    ],
  },

  // ── OMG (Oh My Glam) ─────────────────────────────────────────
  {
    id: 'omg-mattelast-lip-cream',
    brand: 'OMG',
    title: 'OMG — Mattelast Lip Cream Campaign',
    subtitle: 'Product knowledge · 18 shades · creator activation',
    year: '2024',
    sampleIds: [
      'omg-mattelast-lip-cream-pk',
      'omg-mattelast-lip-cream-ugc-1',
    ],
  },

  // ── Numbuzin ─────────────────────────────────────────────────
  {
    id: 'numbuzin-no3-serum-shopee',
    brand: 'Numbuzin',
    title: 'Numbuzin — No.3 Serum on Shopee Campaign',
    subtitle: 'Brief · script · insight · creator activation',
    year: '2025',
    sampleIds: [
      'numbuzin-no3-serum-shopee-brief',
      'numbuzin-no3-serum-shopee-storyline',
      'numbuzin-no3-serum-shopee-insight',
      'numbuzin-no3-serum-shopee-ugc-1',
      'numbuzin-no3-serum-shopee-ugc-2',
    ],
  },

  // ── MS Glow ──────────────────────────────────────────────────
  {
    id: 'msglow-body-lotion',
    brand: 'MS Glow',
    title: 'MS Glow — White Forte Body Lotion Campaign',
    subtitle: 'Brief · script · creator activation',
    year: '2025',
    sampleIds: [
      'msglow-body-lotion-brief',
      'msglow-body-lotion-script',
      'msglow-body-lotion-insight',
      'msglow-body-lotion-ugc-1',
    ],
  },
  {
    id: 'msglow-milk-toner',
    brand: 'MS Glow',
    title: 'MS Glow — Hydra Milk Toner Campaign',
    subtitle: 'Product brief',
    year: '2025',
    sampleIds: [
      'msglow-milk-toner-brief',
    ],
  },

  // ── Garnier (additional) ─────────────────────────────────────
  {
    id: 'garnier-uv-skin-nomorebelang',
    brand: 'Garnier',
    title: 'Garnier — UV Skin #Nomorebelang Campaign',
    subtitle: 'Campaign framework · script · creator activation',
    year: '2022',
    sampleIds: [
      'garnier-uv-skin-nomorebelang-brief',
      'garnier-uv-skin-nomorebelang-storyline',
      'garnier-uv-skin-nomorebelang-ugc-1',
    ],
  },
  {
    id: 'garnier-super-uv-matte',
    brand: 'Garnier',
    title: 'Garnier — Bright Complete Super UV Matte',
    subtitle: '"A Day in My Life" — sunscreen storytelling',
    year: '2026',
    sampleIds: [
      'garnier-super-uv-matte-storyline',
      'garnier-super-uv-matte-insight',
      'garnier-super-uv-matte-ugc-1',
    ],
  },
  {
    id: 'garnier-colors-natural',
    brand: 'Garnier',
    title: 'Garnier — Colors Natural',
    subtitle: 'At-home hair dye — couple comedy storyline',
    year: '2026',
    sampleIds: ['garnier-colors-natural-script', 'garnier-colors-natural-ugc-add-1'],
  },

  // ── Bio-Oil (additional) ─────────────────────────────────────
  {
    id: 'bio-oil-dry-skin-gel',
    brand: 'Bio-Oil',
    title: 'Dry Skin Gel — Storytelling Campaign',
    subtitle: '"Two Friends, Two Skin Stories" · 158K views · 10.5M reach · oil-base gel pioneer · #BioOilDrySkinGel',
    year: '2025',
    sampleIds: [
      'bio-oil-dry-skin-reels-insight',
      'bio-oil-dry-skin-gel-reels-insight-2',
      'bio-oil-dry-skin-gel-stories-insight',
      'bio-oil-dry-skin-gel-kol-brief',
      'bio-oil-dry-skin-gel-storyline',
      'bio-oil-dry-skin-gel-ugc-1',
      'bio-oil-dry-skin-gel-ugc-2',
      'bio-oil-dry-skin-gel-ugc-3',
      'bio-oil-dry-skin-gel-ugc-4',
    ],
  },
  {
    id: 'bio-oil-body-lotion',
    brand: 'Bio-Oil',
    title: 'Body Lotion — Launch Campaign',
    subtitle: '"Husband Interviews Wife" Storytelling · post-pregnancy skin journey · daily body care · "My skin saviour!"',
    year: '2025',
    sampleIds: [
      'bio-oil-body-lotion-kol-brief',
      'bio-oil-body-lotion-insight',
      'bio-oil-body-lotion-insight-2',
      'bio-oil-body-lotion-storyline',
      'bio-oil-body-lotion-ugc-1',
      'bio-oil-body-lotion-ugc-2',
      'bio-oil-body-lotion-ugc-3',
      'bio-oil-body-lotion-ugc-4',
    ],
  },

  // ── Sariayu ───────────────────────────────────────────────────
  {
    id: 'sariayu-natural-glow',
    brand: 'Sariayu',
    title: 'Sariayu — Natural Glow',
    subtitle: 'Two Way Cake & Tinted Moisturizer — before/after review',
    year: '2023',
    sampleIds: [
      'sariayu-natural-glow-brief',
      'sariayu-natural-glow-storyline',
      'sariayu-natural-glow-ugc-1',
    ],
  },

  // ── Wardah (additional) ──────────────────────────────────────
  {
    id: 'wardah-sunscreen-x-lazada',
    brand: 'Wardah',
    title: 'Wardah × Lazada — Sunscreen',
    subtitle: 'Brief · storyline · insight · creator UGC',
    year: '2025',
    collabBrands: ['Lazada'],
    sampleIds: [
      'wardah-sunscreen-lazada-brief',
      'wardah-sunscreen-lazada-storyline',
      'wardah-sunscreen-lazada-insight',
      'wardah-sunscreen-lazada-ugc-1',
      'wardah-sunscreen-lazada-ugc-2',
    ],
  },
  {
    id: 'wardah-acne-derm',
    brand: 'Wardah',
    title: 'Wardah — Acne Derm',
    year: '2025',
    sampleIds: [
      'wardah-acne-derm-brief',
    ],
  },
  {
    id: 'wardah-liquid-foundation',
    brand: 'Wardah',
    title: 'Wardah — Liquid Foundation',
    year: '2025',
    sampleIds: [
      'wardah-liquid-foundation-storyline',
    ],
  },

  // ── GlowTech ──────────────────────────────────────────────────
  {
    id: 'glowtech-skincare',
    brand: 'GlowTech',
    title: 'GlowTech — Skincare',
    subtitle: 'Sea-grapes brightening & acne series — "Mindful Beauty, Starts Here"',
    year: '2024',
    sampleIds: [
      'glowtech-skincare-brief',
      'glowtech-skincare-company-profile',
      'glowtech-skincare-ugc-1',
    ],
  },

  // ── Deorex ────────────────────────────────────────────────────
  {
    id: 'deorex-body-odorizer',
    brand: 'Deorex',
    title: 'Deorex — Body Odorizer',
    subtitle: 'Deodorant-replacement endorsement — spray-on underarm care',
    year: '2023',
    sampleIds: [
      'deorex-body-odorizer-brief',
      'deorex-body-odorizer-insight',
      'deorex-body-odorizer-ugc-1',
    ],
  },

  // ── Kimeskincare ──────────────────────────────────────────────
  {
    id: 'kimeskincare-brightening-soap',
    brand: 'Kimeskincare',
    title: 'Kimeskincare — Luminizing Jeju Brightening Soap',
    subtitle: 'Jeju Volcanic Ash brightening soap — IG Story endorsement',
    year: '2023',
    sampleIds: [
      'kimeskincare-brightening-soap-brief',
      'kimeskincare-brightening-soap-product-knowledge',
      'kimeskincare-brightening-soap-insight',
      'kimeskincare-brightening-soap-ugc-1',
    ],
  },

  // ── La Tulipe ─────────────────────────────────────────────────
  {
    id: 'latulipe-lip-tint-serum',
    brand: 'Latulipe',
    title: 'La Tulipe — Lip Tint Serum',
    subtitle: 'Full review & 6-shade swatch — staining power focus',
    year: '2026',
    sampleIds: [
      'latulipe-lip-tint-serum-brief',
      'latulipe-lip-tint-serum-insight',
      'latulipe-lip-tint-serum-ugc-1',
    ],
  },

  // ── Leka ──────────────────────────────────────────────────────
  {
    id: 'leka-travel-oral-care-kit',
    brand: 'Leka',
    title: 'Leka — Travel Oral Care Kit',
    subtitle: 'Pocket Flosser & Easy Bbrush — Blibli exclusive launch',
    year: '2022',
    sampleIds: [
      'leka-travel-oral-care-kit-brief',
      'leka-travel-oral-care-kit-ugc-1',
    ],
  },

  // ── Lab On Hair ───────────────────────────────────────────────
  {
    id: 'lab-on-hair-hair-ampoule',
    brand: 'Lab On Hair',
    title: 'Lab On Hair — Hair Fall Control Ampoule',
    subtitle: 'PDO + Biotin minoxidil alternative — baby hair growth hook',
    year: '2026',
    sampleIds: [
      'lab-on-hair-hair-ampoule-brief',
      'lab-on-hair-hair-ampoule-script',
      'lab-on-hair-hair-ampoule-igs-brief',
      'lab-on-hair-hair-ampoule-insight-3',
      'lab-on-hair-hair-ampoule-ugc-1',
      'lab-on-hair-hair-ampoule-ugc-2',
      'lab-on-hair-hair-ampoule-ugc-3',
      'lab-on-hair-hair-ampoule-ugc-4',
      'lab-on-hair-hair-ampoule-ugc-5',
    ],
  },

  // ── JXB ───────────────────────────────────────────────────────
  {
    id: 'jxb-mandiri-x-jxb',
    brand: 'JXB',
    title: 'JXB — Mandiri × JXB (Jakarta X Beauty)',
    subtitle: 'Multi-KOL activation — Livin\' by Mandiri promos, 5–8 Dec 2024',
    year: '2024',
    sampleIds: [
      'jxb-mandiri-brief',
      'jxb-mandiri-storyline',
      'jxb-mandiri-insight',
      'jxb-mandiri-ugc-1',
    ],
  },

  // ── Lysca Beauty ──────────────────────────────────────────────
  {
    id: 'lysca-hydrasmoth-sunscreen',
    brand: 'Lysca Beauty',
    title: 'Lysca Beauty — Hydrasmoth Sunscreen Gel',
    subtitle: 'SPF 45 PA++++ — toner/serum/sunscreen combo clickbait hook',
    year: '2026',
    sampleIds: [
      'lysca-hydrasmoth-sunscreen-brief',
      'lysca-hydrasmoth-sunscreen-script',
      'lysca-hydrasmoth-sunscreen-ugc-1',
    ],
  },

  // ── Localu ────────────────────────────────────────────────────
  {
    id: 'localu-brightening-underarm',
    brand: 'Localu',
    title: 'Localu — Brightening Underarm Gel',
    subtitle: '"Show It Don\'t Hide It" — soft-sell underarm brightening',
    year: '2023',
    sampleIds: [
      'localu-brightening-underarm-brief',
      'localu-brightening-underarm-product-knowledge',
      'localu-brightening-underarm-ugc-1',
      'localu-brightening-underarm-ugc-2',
      'localu-brightening-underarm-ugc-3',
      'localu-brightening-underarm-ugc-4',
    ],
  },

  // ── Female Secret ─────────────────────────────────────────────
  {
    id: 'female-secret-essence-toner',
    brand: 'Female Secret',
    title: 'Female Secret — Essence Toner',
    subtitle: '"Skincare Sat-Set, Emang Ada?" — one-step brightening & hydrating essence',
    year: '2023',
    sampleIds: [
      'female-secret-essence-toner-brief',
      'female-secret-essence-toner-script',
      'female-secret-essence-toner-insight',
      'female-secret-essence-toner-ugc-1',
    ],
  },

  // ── Kanzler ───────────────────────────────────────────────────
  {
    id: 'kanzler-crispy-chicken-stick',
    brand: 'Kanzler',
    title: 'Kanzler — Crispy Chicken Stick',
    subtitle: 'Nicholas Saputra OOH billboard tie-in — #ChickenStickViral',
    year: '2023',
    sampleIds: [
      'kanzler-crispy-chicken-stick-brief',
      'kanzler-crispy-chicken-stick-guide',
      'kanzler-crispy-chicken-stick-ugc-1',
      'kanzler-crispy-chicken-stick-ugc-2',
      'kanzler-crispy-chicken-stick-ugc-3',
      'kanzler-crispy-chicken-stick-ugc-4',
    ],
  },

  // ── BCA ───────────────────────────────────────────────────────
  {
    id: 'bca-credit-card',
    brand: 'BCA',
    title: 'BCA — Credit Card',
    subtitle: 'myBCA Ramadan education — "Pack With Me Edisi Libur Lebaran"',
    year: '2025',
    sampleIds: [
      'bca-credit-card-brief',
      'bca-credit-card-storyline',
      'bca-credit-card-insight',
      'bca-credit-card-ugc-1',
    ],
  },
  {
    id: 'bca-umkm-fest',
    brand: 'BCA',
    title: 'BCA — UMKM Fest',
    subtitle: '"Jadi Andalan Lokal" — Pahlawan Budget shopping-haul series',
    year: '2023',
    sampleIds: [
      'bca-umkm-fest-brief',
      'bca-umkm-fest-insight',
      'bca-umkm-fest-ugc-1',
    ],
  },

  // ── Sunlight ──────────────────────────────────────────────────
  {
    id: 'sunlight-rhamno-power',
    brand: 'Sunlight',
    title: 'Sunlight — Rhamno Power',
    subtitle: '"Serum for dishes" — skincare-review-style demo',
    year: '2025',
    sampleIds: [
      'sunlight-rhamno-power-brief',
      'sunlight-rhamno-power-storyline',
      'sunlight-rhamno-power-insight',
      'sunlight-rhamno-power-ugc-1',
    ],
  },

  // ── Picora ────────────────────────────────────────────────────
  {
    id: 'picora-where-memories-find-a-home',
    brand: 'Picora',
    title: 'Picora — Where Memories Find a Home',
    subtitle: 'Photo-frame catalogue — emotional storytelling',
    year: '2025',
    sampleIds: [
      'picora-where-memories-find-a-home-brief',
      'picora-where-memories-find-a-home-storyline',
      'picora-where-memories-find-a-home-ugc-1',
    ],
  },

  // ── PinkRabbit Lens ───────────────────────────────────────────
  {
    id: 'pinkrabbit-lens-best-woman-legacy',
    brand: 'PinkRabbit Lens',
    title: 'Pink Rabbit Lens — Best Woman Legacy',
    subtitle: 'Pink Rabbit Lens × Liunic Sisters — "The New Legacy" collab',
    year: '2025',
    sampleIds: [
      'pinkrabbit-lens-best-woman-legacy-brief',
      'pinkrabbit-lens-best-woman-legacy-ugc-1',
    ],
  },

  // ── LG (additional) ───────────────────────────────────────────
  {
    id: 'lg-puricare-360',
    brand: 'LG',
    title: 'LG — PuriCare 360',
    subtitle: 'Air purifier unboxing & room-tour — 1.1M TikTok views',
    year: '2023',
    sampleIds: [
      'lg-puricare-360-brief',
      'lg-puricare-360-storyline',
      'lg-puricare-360-insight',
      'lg-puricare-360-ugc-1',
    ],
  },

  // ── Newlab ────────────────────────────────────────────────────
  {
    id: 'newlab-fiber-30b-probiotic',
    brand: 'Newlab',
    title: 'Newlab — Fitlogy Fiber 30B Probiotic',
    subtitle: 'Post-workout myth-busting hook — 30B probiotics, low-laxative formula',
    year: '2026',
    sampleIds: [
      'newlab-fiber-30b-probiotic-brief',
      'newlab-new-product-knowledge',
      'newlab-fiber-30b-probiotic-insight',
      'newlab-fiber-30b-probiotic-ugc-1',
    ],
  },

  // ── d'Alba ────────────────────────────────────────────────────
  {
    id: 'dalba-first-spray-serum',
    brand: "d'Alba",
    title: "d'Alba — First Spray Serum",
    subtitle: 'White Truffle premium vegan spray serum — personal sharing-session format',
    year: '2023',
    sampleIds: [
      'dalba-first-spray-serum-brief',
      'dalba-first-spray-serum-ugc-1',
    ],
  },

  // ── Astro ─────────────────────────────────────────────────────
  {
    id: 'astro-gajian-spesial-anniversary',
    brand: 'Astro',
    title: 'Astro — Gajian Spesial Anniversary',
    subtitle: 'Payday-horror concept — Buy 3 Pay 2, referral discount CTA',
    year: '2023',
    sampleIds: [
      'astro-gajian-spesial-brief',
      'astro-gajian-spesial-storyline',
      'astro-gajian-spesial-insight',
      'astro-gajian-spesial-ugc-1',
    ],
  },

  // ── D'Savior ──────────────────────────────────────────────────
  {
    id: 'dsavior-dark-spot-solution',
    brand: "D'Savior",
    title: "D'Savior — Dark Spot Solution",
    subtitle: 'Bodycare range — Body Serum, Peeling Spray, Body Oil',
    year: '2026',
    sampleIds: [
      'dsavior-product-knowledge',
      'dsavior-dark-spot-solution-ugc-1',
    ],
  },

  // ── Jergens ───────────────────────────────────────────────────
  {
    id: 'jergens-ultra-care-lotion',
    brand: 'Jergens',
    title: 'Jergens — Ultra Care Lotion',
    subtitle: '#FeelTheSkinhancement — dry-skin review + product demo',
    year: '2023',
    sampleIds: [
      'jergens-ultra-care-guideline',
      'jergens-ultra-care-product-knowledge',
      'jergens-ultra-care-script',
      'jergens-ultra-care-reels-insight',
      'jergens-ultra-care-ugc-1',
    ],
  },
  {
    id: 'jergens-ultra-care-giveaway',
    brand: 'Jergens',
    title: 'Jergens — Ultra Care Giveaway',
    subtitle: '50 pcs Mini Size giveaway — #FeelTheSkinhancement',
    year: '2023',
    sampleIds: [
      'jergens-giveaway-script',
      'jergens-giveaway-insight',
      'jergens-giveaway-ugc-1',
    ],
  },

  // ── ESQA ──────────────────────────────────────────────────────
  {
    id: 'esqa-your-skin-flex',
    brand: 'ESQA',
    title: 'ESQA — Your Skin Flex',
    subtitle: 'Minimalist Serum Concealer & Eye Tint Corrector',
    year: '2024',
    sampleIds: ['esqa-your-skin-flex-brief', 'esqa-your-skin-flex-ugc-1'],
  },

  // ── Eze Nails ─────────────────────────────────────────────────
  {
    id: 'eze-nails-flawless-reunion',
    brand: 'Eze Nails',
    title: 'Eze Nails — Flawless Reunion',
    subtitle: 'Stefany Talita × Aghnia collab — Ramadan launch',
    year: '2025',
    sampleIds: ['eze-nails-flawless-reunion-catalogue', 'eze-nails-flawless-reunion-event-invite'],
  },

  // ── Glafidsya ─────────────────────────────────────────────────
  {
    id: 'glafidsya-premium-ferment-barrier',
    brand: 'Glafidsya',
    title: 'Glafidsya — Premium Ferment Barrier Supporting Set',
    subtitle: '"Susuk modern" doctor-chat TikTok hook — 1.1M views',
    year: '2024',
    sampleIds: [
      'glafidsya-premium-ferment-barrier-script',
      'glafidsya-premium-ferment-barrier-product-knowledge',
      'glafidsya-premium-ferment-barrier-insight',
      'glafidsya-premium-ferment-barrier-ugc-1',
    ],
  },

  // ── Xi Xiu Cosmetic ───────────────────────────────────────────
  {
    id: 'xixiu-divine-lipteen-stain',
    brand: 'Xi Xiu Cosmetic',
    title: 'Xi Xiu Cosmetic — Divine Lipteen Stain',
    subtitle: '"Stay Teen" lip tint — 6 shades, Caramel Popcorn scent',
    year: '2026',
    sampleIds: ['xixiu-divine-lipteen-stain-brief', 'xixiu-divine-lipteen-stain-ugc-1'],
  },

  // ── Tansofficial ──────────────────────────────────────────────
  {
    id: 'tansofficial-ugc-campaign',
    brand: 'Tansofficial',
    title: 'Tansofficial — Creator UGC',
    subtitle: 'Published UGC collection',
    year: '2026',
    sampleIds: [
      'tansofficial-ugc-1',
      'tansofficial-ugc-2',
      'tansofficial-ugc-3',
      'tansofficial-ugc-4',
      'tansofficial-ugc-5',
      'tansofficial-ugc-6',
    ],
  },

  // ── Zwitsal ───────────────────────────────────────────────────
  {
    id: 'zwitsal-prebiotic-moisturizer-bath',
    brand: 'Zwitsal',
    title: 'Zwitsal — H&B Natural Prebiotic Moisturizer',
    subtitle: '"Fun Bath Moment" — Storyteller & Mega KOL activation',
    year: '2022',
    sampleIds: [
      'zwitsal-prebiotic-moisturizer-brief',
      'zwitsal-prebiotic-moisturizer-insight',
      'zwitsal-prebiotic-moisturizer-ugc-1',
      'zwitsal-prebiotic-moisturizer-ugc-2',
      'zwitsal-prebiotic-moisturizer-ugc-3',
    ],
  },
  {
    id: 'zwitsal-momen-bonding-bermakna',
    brand: 'Zwitsal',
    title: "Zwitsal — Festival Momen Bonding Bermakna",
    subtitle: "Mother's Day event — PressCon & Baby Spa with Mom&Jo",
    year: '2022',
    sampleIds: [
      'zwitsal-momen-bonding-bermakna-kol-brief',
      'zwitsal-momen-bonding-bermakna-rundown',
    ],
  },

  // ── Saff&co ───────────────────────────────────────────────────
  {
    id: 'saffnco-xocolatl',
    brand: 'Saff&co',
    title: 'SAFF & Co. — XOCOLATL',
    subtitle: 'Chocolatey Gourmand Floral — multi-channel KOL review',
    year: '2026',
    sampleIds: ['saffnco-xocolatl-brief', 'saffnco-xocolatl-insight', 'saffnco-xocolatl-ugc-1'],
  },
  {
    id: 'saffnco-iliad',
    brand: 'Saff&co',
    title: 'SAFF & Co. — ILIAD',
    subtitle: 'Solar Amber Floral — "Golden Age of ILIAD"',
    year: '2026',
    sampleIds: ['saffnco-iliad-brief', 'saffnco-iliad-insight'],
  },
  {
    id: 'saffnco-las-pozas',
    brand: 'Saff&co',
    title: 'SAFF & Co. — LAS POZAS',
    subtitle: '"Journey Into Serenity" — calming green/woody scent',
    year: '2026',
    sampleIds: ['saffnco-las-pozas-brief'],
  },
  {
    id: 'saffnco-troupe',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Troupe',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-troupe-insight', 'saffnco-troupe-ugc-1'],
  },
  {
    id: 'saffnco-shower-potion',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Shower Potion',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-shower-potion-brief',
      'saffnco-shower-potion-insight-1',
      'saffnco-shower-potion-insight-2',
      'saffnco-shower-potion-visual',
      'saffnco-shower-potion-ugc-1',
      'saffnco-shower-potion-ugc-2',
    ],
  },
  {
    id: 'saffnco-cloudmist',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Cloudmist',
    subtitle: 'Alunan Hati Cloud Mist — IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-cloudmist-brief',
      'saffnco-cloudmist-visual',
      'saffnco-cloudmist-insight',
      'saffnco-cloudmist-ugc-1',
    ],
  },
  {
    id: 'saffnco-cloudmist-travel-size',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Cloudmist Travel Size',
    subtitle: 'Launch promo — IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-cloudmist-travel-size-brief',
      'saffnco-cloudmist-travel-size-insight',
      'saffnco-cloudmist-travel-size-ugc-1',
    ],
  },
  {
    id: 'saffnco-eulalie',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Eulalie',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-eulalie-brief', 'saffnco-eulalie-insight', 'saffnco-eulalie-ugc-1'],
  },
  {
    id: 'saffnco-room-potion',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Room Potion',
    subtitle: '"Forms of Eden" home fragrance — IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-room-potion-brief', 'saffnco-room-potion-insight', 'saffnco-room-potion-ugc-1'],
  },
  {
    id: 'saffnco-oren-hitam',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Oren Hitam',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-oren-hitam-insight'],
  },
  {
    id: 'saffnco-kie-raha',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Kie Raha',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-kie-raha-insight'],
  },
  {
    id: 'saffnco-sofr',
    brand: 'Saff&co',
    title: 'SAFF & Co. — S.O.F.R',
    subtitle: '"Sunset on French Riviera" — IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-sofr-brief', 'saffnco-sofr-insight', 'saffnco-sofr-ugc-1'],
  },
  {
    id: 'saffnco-kirithra',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Kirithra',
    subtitle: 'IG Story content series — free merchandise giveaway',
    year: '2025',
    sampleIds: [
      'saffnco-kirithra-brief',
      'saffnco-kirithra-insight',
      'saffnco-kirithra-ugc-1',
      'saffnco-kirithra-ugc-2',
    ],
  },
  {
    id: 'saffnco-body-potion-ostara',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Body Potion Ostara',
    subtitle: '"Heavenly Potion" — Ode to Ostara — IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-heavenly-potion-product-knowledge',
      'saffnco-body-potion-ostara-insight',
      'saffnco-body-potion-ostara-ugc-1',
    ],
  },
  {
    id: 'saffnco-ostara',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Ostara',
    subtitle: 'Extrait de Parfum — IG Story content series',
    year: '2026',
    sampleIds: ['saffnco-ostara-insight', 'saffnco-ostara-visual'],
  },
  {
    id: 'saffnco-irai-leima',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Irai Leima',
    subtitle: '"Requiem of the Abyss" — #celestialcascade — IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-irai-leima-brief',
      'saffnco-irai-leima-rundown',
      'saffnco-irai-leima-insight',
      'saffnco-irai-leima-ugc-1',
    ],
  },
  {
    id: 'saffnco-minouet',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Minouet',
    subtitle: 'IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-minouet-brief',
      'saffnco-minouet-visual',
      'saffnco-minouet-insight-1',
      'saffnco-minouet-insight-2',
      'saffnco-minouet-ugc-1',
    ],
  },
  {
    id: 'saffnco-maleali',
    brand: 'Saff&co',
    title: 'SAFF & Co. — Maleali',
    subtitle: 'Exclusive launch — #TouchOfLegacy — IG Story content series',
    year: '2026',
    sampleIds: [
      'saffnco-maleali-brief',
      'saffnco-maleali-visual',
      'saffnco-maleali-insight',
      'saffnco-maleali-ugc-1',
    ],
  },

  // ── Bio Beauty Lab ───────────────────────────────────────────
  {
    id: 'bio-beauty-lab-acne-solution',
    brand: 'Bio Beauty Lab',
    title: 'Bio Beauty Lab — Acne Calming Spot Gel',
    subtitle: '"Meredakan Jerawat dalam 5 Jam" — Salsphere & Biostine Galasalate',
    year: '2024',
    sampleIds: [
      'bio-beauty-lab-acne-solution-brief',
      'bio-beauty-lab-acne-solution-insight',
      'bio-beauty-lab-acne-solution-ugc-1',
    ],
  },

  // ── Biolage ──────────────────────────────────────────────────
  {
    id: 'biolage-haircation',
    brand: 'Biolage',
    title: 'Biolage — Haircation',
    subtitle: 'Scalp Refresher — "#KesegaranInstan24Jam" instant cooling',
    year: '2024',
    sampleIds: [
      'biolage-haircation-brief',
      'biolage-haircation-insight',
      'biolage-haircation-ugc-1',
    ],
  },
  {
    id: 'biolage-hairloss',
    brand: 'Biolage',
    title: 'Biolage — Hairloss',
    subtitle: '"Generasi Rambut Kuat" — Aminexil Serum + Fiberstrong Shampoo',
    year: '2022',
    sampleIds: [
      'biolage-hairloss-brief',
      'biolage-hairloss-insight',
      'biolage-hairloss-ugc-1',
      'biolage-hairloss-ugc-2',
      'biolage-hairloss-ugc-3',
    ],
  },

  // ── Lifebuddy ────────────────────────────────────────────────
  {
    id: 'lifebuddy-fybermore',
    brand: 'Lifebuddy',
    title: 'Lifebuddy — Fybermore',
    subtitle: 'High-fiber drink powder — diet-journey content format',
    year: '2023',
    sampleIds: [
      'lifebuddy-fybermore-brief',
      'lifebuddy-fybermore-ugc-1',
      'lifebuddy-fybermore-ugc-2',
    ],
  },
  {
    id: 'lifebuddy-campaign-2',
    brand: 'Lifebuddy',
    title: 'Lifebuddy — Campaign 2',
    subtitle: 'Life Buddy Fybermore — second KOL activation',
    year: '2023',
    sampleIds: [
      'lifebuddy-campaign-2-brief',
      'lifebuddy-campaign-2-ugc-1',
    ],
  },
  {
    id: 'lifebuddy-birthday',
    brand: 'Lifebuddy',
    title: 'Lifebuddy — Anniversary Gifting',
    subtitle: '"Anti Melilit" bouquet unboxing — anniversary promo',
    year: '2023',
    sampleIds: [
      'lifebuddy-birthday-brief',
      'lifebuddy-birthday-visual',
      'lifebuddy-birthday-ugc-1',
    ],
  },

  // ── Focallure ────────────────────────────────────────────────
  {
    id: 'focallure-revolution',
    brand: 'Focallure',
    title: 'Focallure — FocalluRevolution',
    subtitle: 'PR Package advent calendar unboxing — flagship brand event',
    year: '2024',
    sampleIds: [
      'focallure-revolution-brief',
      'focallure-revolution-ugc-1',
    ],
  },
  {
    id: 'wardah-moisturizer',
    brand: 'Wardah',
    title: 'Wardah — Moisturizer',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'wardah-moisturizer-ugc-1',
    ],
  },
  {
    id: 'unilever-creator-ugc',
    brand: 'Unilever',
    title: 'Unilever — Creator UGC',
    subtitle: 'Published creator content',
    year: '2026',
    sampleIds: [
      'unilever-ugc-1',
      'unilever-ugc-2',
      'unilever-ugc-3',
      'unilever-ugc-4',
    ],
  },
  {
    id: 'somethinc-ugc-general',
    brand: 'Somethinc',
    title: 'Somethinc — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-ugc-general-ugc-1',
    ],
  },
  {
    id: 'somethinc-red-flag',
    brand: 'Somethinc',
    title: 'Somethinc — Red Flag',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-red-flag-ugc-1',
    ],
  },
  {
    id: 'somethinc-powder-foundation',
    brand: 'Somethinc',
    title: 'Somethinc — Powder Foundation',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-powder-foundation-ugc-1',
    ],
  },
  {
    id: 'somethinc-microneedle',
    brand: 'Somethinc',
    title: 'Somethinc — Microneedle',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-microneedle-ugc-1',
    ],
  },
  {
    id: 'somethinc-lip-plump',
    brand: 'Somethinc',
    title: 'Somethinc — Lip Plump',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-lip-plump-ugc-1',
      'somethinc-lip-plump-ugc-add-1',
    ],
  },
  {
    id: 'somethinc-checkmate-lebaran',
    brand: 'Somethinc',
    title: 'Somethinc — Checkmate Lebaran',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-checkmate-lebaran-ugc-1',
    ],
  },
  {
    id: 'somethinc-blush',
    brand: 'Somethinc',
    title: 'Somethinc — Blush',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-blush-ugc-1',
    ],
  },
  {
    id: 'somethinc-bukber',
    brand: 'Somethinc',
    title: 'Somethinc — Bukber',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-bukber-ugc-1',
      'somethinc-bukber-ugc-2',
    ],
  },
  {
    id: 'scarlett-ugc-general',
    brand: 'Scarlett',
    title: 'Scarlett — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'scarlett-ugc-general-1',
    ],
  },
  {
    id: 'pullman-hotel-ugc-general',
    brand: 'Pullman Hotel',
    title: 'Pullman Hotel — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'pullman-hotel-ugc-1',
    ],
  },
  {
    id: 'proem-ugc-general',
    brand: 'Proem',
    title: 'Proem — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'proem-ugc-1',
    ],
  },
  {
    id: 'ponds-micellar-water',
    brand: 'Pond\'s',
    title: 'Pond\'s — Micellar Water',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'ponds-micellar-water-ugc-1',
    ],
  },
  {
    id: 'ponds-event',
    brand: 'Pond\'s',
    title: 'Pond\'s — Event',
    subtitle: 'Published content',
    year: '2026',
    sampleIds: [
      'ponds-event-content-1',
    ],
  },
  {
    id: 'ponds-toner',
    brand: 'Pond\'s',
    title: 'Pond\'s — Toner',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'ponds-toner-ugc-1',
    ],
  },
  {
    id: 'ponds-serum',
    brand: 'Pond\'s',
    title: 'Pond\'s — Serum',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'ponds-serum-ugc-1',
    ],
  },
  {
    id: 'maybelline-superstay',
    brand: 'Maybelline',
    title: 'Maybelline — Superstay',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'maybelline-superstay-ugc-1',
    ],
  },
  {
    id: 'mop-beauty-ugc-general',
    brand: 'MOP Beauty',
    title: 'MOP Beauty — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'mop-beauty-ugc-1',
    ],
  },
  {
    id: 'novo-ugc-general',
    brand: 'Novo',
    title: 'Novo — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'novo-ugc-1',
    ],
  },
  {
    id: 'maybelline-sky-high',
    brand: 'Maybelline',
    title: 'Maybelline — Sky High Mascara',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'maybelline-sky-high-ugc-1',
    ],
  },
  {
    id: 'loreal-eye-serum',
    brand: 'L\'Oréal',
    title: 'L\'Oréal — Eye Serum',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'loreal-eye-serum-ugc-1',
    ],
  },
  {
    id: 'lazada-ugc-general',
    brand: 'Lazada',
    title: 'Lazada — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'lazada-ugc-general-1',
      'lazada-ugc-general-add-1',
    ],
  },
  {
    id: 'judydoll-lip-cream',
    brand: 'Judydoll',
    title: 'Judydoll — Lip Cream',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'judydoll-lip-cream-ugc-1',
    ],
  },
  {
    id: 'judydoll-eyeliner',
    brand: 'Judydoll',
    title: 'Judydoll — Eyeliner',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'judydoll-eyeliner-ugc-1',
    ],
  },
  {
    id: 'jacquelle-foundation',
    brand: 'Jacquelle',
    title: 'Jacquelle — Foundation',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'jacquelle-foundation-ugc-1',
    ],
  },
  {
    id: 'goute-ugc-general',
    brand: 'Goute',
    title: 'Goute — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'goute-ugc-1',
    ],
  },
  {
    id: 'garnier-vitamin-c',
    brand: 'Garnier',
    title: 'Garnier — Vitamin C',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-vitamin-c-ugc-1',
      'garnier-vitamin-c-ugc-2',
      'garnier-vitamin-c-ugc-3',
    ],
  },
  {
    id: 'garnier-uv-sunscreen-ugc',
    brand: 'Garnier',
    title: 'Garnier — UV Sunscreen',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-uv-sunscreen-ugc-ugc-1',
      'garnier-uv-sunscreen-ugc-ugc-2',
      'garnier-uv-sunscreen-ugc-ugc-3',
    ],
  },
  {
    id: 'garnier-sunscreen-mist',
    brand: 'Garnier',
    title: 'Garnier — Sunscreen Mist',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-sunscreen-mist-ugc-1',
      'garnier-sunscreen-mist-ugc-2',
    ],
  },
  {
    id: 'garnier-micellar-water',
    brand: 'Garnier',
    title: 'Garnier — Micellar Water',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-micellar-water-ugc-1',
      'garnier-micellar-water-ugc-2',
      'garnier-micellar-water-ugc-add-1',
    ],
  },
  {
    id: 'garnier-green-academy',
    brand: 'Garnier',
    title: 'Garnier — Green Academy',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-green-academy-ugc-1',
      'garnier-green-academy-ugc-2',
    ],
  },
  {
    id: 'esqa-concealer',
    brand: 'ESQA',
    title: 'ESQA — Concealer',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'esqa-concealer-ugc-1',
    ],
  },
  {
    id: 'elformula-sunscreen',
    brand: 'Elformula',
    title: 'Elformula — Sunscreen',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'elformula-sunscreen-ugc-1',
    ],
  },
  {
    id: 'dove-micellar-shampoo',
    brand: 'Dove',
    title: 'Dove — Micellar Shampoo',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'dove-micellar-shampoo-ugc-1',
    ],
  },
  {
    id: 'biore-cleansers',
    brand: 'Biore',
    title: 'Biore — Oil Cleanser & Soap',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'biore-oil-cleanser-ugc-add-1',
      'biore-soap-ugc-add-1',
    ],
  },
  {
    id: 'number76-ugc',
    brand: 'Number76',
    title: 'Number76 — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'number76-ugc-add-1',
      'number76-ugc-add-2',
    ],
  },
  {
    id: 'google-ugc',
    brand: 'Google',
    title: 'Google — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'google-ugc-add-1',
      'google-ugc-add-2',
    ],
  },
  {
    id: 'garnier-micellar-ugc',
    brand: 'Garnier',
    title: 'Garnier — Micellar Water',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'garnier-micellar-ugc-add-1',
    ],
  },
  {
    id: 'maybelline-superstay-powder-ugc',
    brand: 'Maybelline',
    title: 'Maybelline — SuperStay Powder',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'maybelline-superstay-powder-ugc-add-1',
    ],
  },
  {
    id: 'bca-more-documents',
    brand: 'BCA',
    title: 'BCA — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'bca-doc-bca-content-example',
    ],
  },
  {
    id: 'beauty-of-joseon-more-documents',
    brand: 'Beauty of Joseon',
    title: 'Beauty of Joseon — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'beauty-of-joseon-doc-brief-apricot-blossom-peeling-gel-campaign-2',
      'beauty-of-joseon-doc-brief-boj-centella',
    ],
  },
  {
    id: 'salsa-more-documents',
    brand: 'Salsa',
    title: 'Salsa — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'salsa-doc-brief-cushion-tiktok',
      'salsa-doc-thumbnail-youtube',
    ],
  },
  {
    id: 'haruharu-wonder-more-documents',
    brand: 'HaruHaru Wonder',
    title: 'HaruHaru Wonder — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'haruharu-wonder-doc-brief-haruharu-wonder',
    ],
  },
  {
    id: 'natur-e-more-documents',
    brand: 'Natur-E',
    title: 'Natur-E — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'natur-e-doc-brief-natur-e-natural-glow',
    ],
  },
  {
    id: 'wardah-more-documents',
    brand: 'Wardah',
    title: 'Wardah — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'wardah-doc-wardah-skin-update',
    ],
  },
  {
    id: 'dr-belle-more-documents',
    brand: 'dr. Belle',
    title: 'dr. Belle — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'dr-belle-doc-dr-belle-script',
    ],
  },
  {
    id: 'ciara-more-documents',
    brand: 'Ciara',
    title: 'Ciara — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'ciara-doc-insight-ciara-2',
    ],
  },
  {
    id: 'purekids-more-documents',
    brand: 'Purekids',
    title: 'Purekids — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'purekids-doc-purekids-toothpaste-storyline',
    ],
  },
  {
    id: 'lencir-more-documents',
    brand: 'Lencir',
    title: 'Lencir — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'lencir-doc-storyline-lencir-lifestyle-daily-routine-approach',
    ],
  },
  {
    id: 'saff-co-more-documents',
    brand: 'Saff&co',
    title: 'Saff&co — More documents',
    subtitle: 'Briefs, scripts and insights',
    year: '',
    sampleIds: [
      'saff-co-doc-saff-co-portfolio',
    ],
  },
  {
    id: 'somethinc-brow',
    brand: 'Somethinc',
    title: 'Somethinc — Brow',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-brow-ugc-add-1',
    ],
  },
  {
    id: 'somethinc-cushion',
    brand: 'Somethinc',
    title: 'Somethinc — Cushion',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'somethinc-cushion-ugc-add-1',
      'somethinc-cushion-ugc-add-2',
    ],
  },
  {
    id: 'vaseline-ugc',
    brand: 'Vaseline',
    title: 'Vaseline — Published UGC',
    subtitle: 'Published UGC',
    year: '2026',
    sampleIds: [
      'vaseline-ugc-add-1',
    ],
  },
  {
    id: 'sociolla-campaign',
    brand: 'Sociolla',
    title: 'Sociolla — KOL Campaign',
    subtitle: 'Product knowledge brief, UGC and performance insight',
    year: '2023',
    sampleIds: [
      'sociolla-campaign-brief',
      'sociolla-campaign-insight',
      'sociolla-campaign-ugc-1',
    ],
  },
  {
    id: 'rojukiss-campaign',
    brand: 'Rojukiss',
    title: 'Rojukiss — KOL Campaign',
    subtitle: 'Brief, storyline, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'rojukiss-campaign-brief',
      'rojukiss-campaign-storyline',
      'rojukiss-campaign-insight',
      'rojukiss-campaign-ugc-1',
      'rojukiss-campaign-ugc-2',
      'rojukiss-campaign-ugc-3',
      'rojukiss-campaign-ugc-4',
    ],
  },
  {
    id: 'jacquelle-launching-set',
    brand: 'Jacquelle',
    title: 'Jacquelle — Launching Set',
    subtitle: 'Launch-product storyline, graphics and UGC',
    year: '2025',
    sampleIds: [
      'jacquelle-launching-set-storyline',
      'jacquelle-launching-set-visual-1',
      'jacquelle-launching-set-visual-2',
      'jacquelle-launching-set-visual-3',
      'jacquelle-launching-set-visual-4',
      'jacquelle-launching-set-visual-5',
      'jacquelle-launching-set-visual-6',
      'jacquelle-launching-set-ugc-1',
      'jacquelle-launching-set-ugc-2',
      'jacquelle-launching-set-ugc-3',
      'jacquelle-launching-set-ugc-4',
    ],
  },
  {
    id: 'jacquelle-disney-graphic',
    brand: 'Jacquelle',
    title: 'Jacquelle × Disney — Graphic',
    subtitle: 'Graphic-only content',
    year: '2025',
    sampleIds: [
      'jacquelle-disney-graphic-ugc-1',
    ],
  },
  {
    id: 'jacquelle-powder-blur',
    brand: 'Jacquelle',
    title: 'Jacquelle — Powder Blur Effect',
    subtitle: 'Script and UGC',
    year: '2025',
    sampleIds: [
      'jacquelle-powder-blur-script',
      'jacquelle-powder-blur-ugc-1',
    ],
  },
  {
    id: 'oatside-functional-benefit',
    brand: 'Oatside',
    title: 'Oatside — Functional Benefit',
    subtitle: 'Brief, content guideline, script, UGC and performance insight',
    year: '2024',
    sampleIds: [
      'oatside-functional-benefit-brief',
      'oatside-functional-benefit-brief-content-guideline',
      'oatside-functional-benefit-script',
      'oatside-functional-benefit-insight',
      'oatside-functional-benefit-ugc-1',
    ],
  },
  {
    id: 'elformula-peeling-serum-1',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 1',
    subtitle: 'Shared IGS brief — first campaign',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-1-visual-1',
      'elformula-peeling-serum-1-ugc-1',
      'elformula-peeling-serum-1-ugc-2',
      'elformula-peeling-serum-1-ugc-3',
    ],
  },
  {
    id: 'elformula-peeling-serum-2',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 2',
    subtitle: 'Shared IGS brief — campaign 2',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-2-brief',
      'elformula-peeling-serum-2-insight',
      'elformula-peeling-serum-2-ugc-1',
      'elformula-peeling-serum-2-ugc-2',
      'elformula-peeling-serum-2-ugc-3',
    ],
  },
  {
    id: 'elformula-peeling-serum-3',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 3',
    subtitle: 'Shared IGS brief — campaign 3',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-3-visual-1',
      'elformula-peeling-serum-3-insight',
    ],
  },
  {
    id: 'elformula-peeling-serum-4',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 4',
    subtitle: 'Shared IGS brief — campaign 4',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-4-visual-1',
      'elformula-peeling-serum-4-insight',
      'elformula-peeling-serum-4-ugc-1',
      'elformula-peeling-serum-4-ugc-2',
    ],
  },
  {
    id: 'elformula-peeling-serum-5',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 5',
    subtitle: 'Shared IGS brief — campaign 5',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-5-visual-1',
      'elformula-peeling-serum-5-insight',
      'elformula-peeling-serum-5-ugc-1',
      'elformula-peeling-serum-5-ugc-2',
    ],
  },
  {
    id: 'elformula-peeling-serum-6',
    brand: 'Elformula',
    title: 'Elformula — Peeling Serum 6',
    subtitle: 'Shared IGS brief — campaign 6',
    year: '2025',
    sampleIds: [
      'elformula-peeling-serum-brief',
      'elformula-peeling-serum-6-visual-1',
      'elformula-peeling-serum-6-ugc-1',
      'elformula-peeling-serum-6-ugc-2',
    ],
  },
  {
    id: 'elformula-cb-moist',
    brand: 'Elformula',
    title: 'Elformula — CB Moist',
    subtitle: 'Brief, visual and UGC',
    year: '2025',
    sampleIds: [
      'elformula-cb-moist-brief',
      'elformula-cb-moist-visual-1',
      'elformula-cb-moist-ugc-1',
      'elformula-cb-moist-ugc-2',
    ],
  },
  {
    id: 'elformula-set',
    brand: 'Elformula',
    title: 'Elformula — Set (Peeling Serum + CB Moist)',
    subtitle: 'UGC',
    year: '2025',
    sampleIds: [
      'elformula-set-ugc-1',
      'elformula-set-ugc-2',
      'elformula-set-ugc-3',
    ],
  },
  {
    id: 'dove-deo-blg',
    brand: 'Dove',
    title: 'Dove Deo — BLG',
    subtitle: 'KOL brief, UGC and performance insight',
    year: '2023',
    sampleIds: [
      'dove-deo-blg-brief',
      'dove-deo-blg-insight',
      'dove-deo-blg-ugc-1',
      'dove-deo-blg-ugc-2',
    ],
  },
  {
    id: 'dove-deo-pink',
    brand: 'Dove',
    title: 'Dove Deo — Pink',
    subtitle: 'UGC',
    year: '2023',
    sampleIds: [
      'dove-deo-pink-ugc-1',
    ],
  },
  {
    id: 'dove-deo-trendjacking',
    brand: 'Dove',
    title: 'Dove Deo — Trendjacking',
    subtitle: 'TikTok trendjacking brief, UGC and performance insight',
    year: '2023',
    sampleIds: [
      'dove-deo-trendjacking-brief',
      'dove-deo-trendjacking-insight',
      'dove-deo-trendjacking-ugc-1',
    ],
  },
  {
    id: 'ponds-age-miracle',
    brand: 'Pond\'s',
    title: 'Pond\'s — Age Miracle',
    subtitle: 'Brief, script, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ponds-age-miracle-brief',
      'ponds-age-miracle-script',
      'ponds-age-miracle-insight',
      'ponds-age-miracle-ugc-1',
    ],
  },
  {
    id: 'ponds-respondskapannikah',
    brand: 'Pond\'s',
    title: 'Pond\'s — #resPONDSkapannikah',
    subtitle: 'Conversion brief, script and UGC',
    year: '2026',
    sampleIds: [
      'ponds-respondskapannikah-brief',
      'ponds-respondskapannikah-script',
      'ponds-respondskapannikah-ugc-1',
    ],
  },
  {
    id: 'lux-bluebells-botanicals',
    brand: 'Lux',
    title: 'Lux — Bluebells Botanicals',
    subtitle: 'Brief, storyline, UGC and reel insight',
    year: '2023',
    sampleIds: [
      'lux-bluebells-botanicals-brief',
      'lux-bluebells-botanicals-storyline',
      'lux-bluebells-botanicals-insight',
      'lux-bluebells-botanicals-ugc-1',
      'lux-bluebells-botanicals-ugc-2',
      'lux-bluebells-botanicals-ugc-3',
      'lux-bluebells-botanicals-ugc-4',
      'lux-bluebells-botanicals-ugc-5',
      'lux-bluebells-botanicals-ugc-6',
      'lux-bluebells-botanicals-ugc-7',
    ],
  },
  {
    id: 'lux-payday',
    brand: 'Lux',
    title: 'Lux — Payday',
    subtitle: 'IG Story UGC',
    year: '2023',
    sampleIds: [
      'lux-payday-ugc-1',
      'lux-payday-ugc-2',
      'lux-payday-ugc-3',
      'lux-payday-ugc-4',
    ],
  },
  {
    id: 'brighty-campaign-1',
    brand: 'Brighty',
    title: 'Brighty — Campaign 1',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-1-insight',
      'brighty-campaign-1-ugc-1',
      'brighty-campaign-1-ugc-2',
    ],
  },
  {
    id: 'brighty-campaign-2',
    brand: 'Brighty',
    title: 'Brighty — Campaign 2',
    subtitle: 'Visuals, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-2-visual-1',
      'brighty-campaign-2-insight',
      'brighty-campaign-2-ugc-1',
      'brighty-campaign-2-ugc-2',
    ],
  },
  {
    id: 'brighty-campaign-3',
    brand: 'Brighty',
    title: 'Brighty — Campaign 3',
    subtitle: 'Visuals, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-3-visual-1',
      'brighty-campaign-3-visual-2',
      'brighty-campaign-3-insight',
      'brighty-campaign-3-ugc-1',
    ],
  },
  {
    id: 'brighty-campaign-4',
    brand: 'Brighty',
    title: 'Brighty — Campaign 4',
    subtitle: 'Visuals, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-4-visual-1',
      'brighty-campaign-4-insight',
      'brighty-campaign-4-ugc-1',
    ],
  },
  {
    id: 'brighty-campaign-5',
    brand: 'Brighty',
    title: 'Brighty — Campaign 5',
    subtitle: 'Visuals, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-5-visual-1',
      'brighty-campaign-5-insight',
      'brighty-campaign-5-ugc-1',
      'brighty-campaign-5-ugc-2',
      'brighty-campaign-5-ugc-3',
    ],
  },
  {
    id: 'brighty-campaign-6',
    brand: 'Brighty',
    title: 'Brighty — Campaign 6',
    subtitle: 'Visuals, UGC and performance insight',
    year: '2025',
    sampleIds: [
      'brighty-campaign-6-visual-1',
      'brighty-campaign-6-visual-2',
      'brighty-campaign-6-insight',
      'brighty-campaign-6-ugc-1',
    ],
  },
  {
    id: 'ciara-campaign-1',
    brand: 'Ciara',
    title: 'Ciara — Campaign 1',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-1-insight',
      'ciara-campaign-1-ugc-1',
      'ciara-campaign-1-ugc-2',
      'ciara-campaign-1-ugc-3',
    ],
  },
  {
    id: 'ciara-campaign-2',
    brand: 'Ciara',
    title: 'Ciara — Campaign 2',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-2-visual-1',
      'ciara-campaign-2-insight',
      'ciara-campaign-2-ugc-1',
      'ciara-campaign-2-ugc-2',
      'ciara-campaign-2-ugc-3',
    ],
  },
  {
    id: 'ciara-campaign-3',
    brand: 'Ciara',
    title: 'Ciara — Campaign 3',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-3-visual-1',
      'ciara-campaign-3-insight',
      'ciara-campaign-3-ugc-1',
      'ciara-campaign-3-ugc-2',
    ],
  },
  {
    id: 'ciara-campaign-5',
    brand: 'Ciara',
    title: 'Ciara — Campaign 5',
    subtitle: 'Performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-5-visual-1',
      'ciara-campaign-5-insight',
    ],
  },
  {
    id: 'ciara-campaign-6',
    brand: 'Ciara',
    title: 'Ciara — Campaign 6',
    subtitle: 'Performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-6-insight',
    ],
  },
  {
    id: 'ciara-campaign-7',
    brand: 'Ciara',
    title: 'Ciara — Campaign 7',
    subtitle: 'Performance insight',
    year: '2025',
    sampleIds: [
      'ciara-campaign-7-insight',
    ],
  },
  {
    id: 'ciara-stretchmark-2',
    brand: 'Ciara',
    title: 'Ciara — Stretch Mark Booster Cream 2',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ciara-stretchmark-2-insight',
      'ciara-stretchmark-2-ugc-1',
      'ciara-stretchmark-2-ugc-2',
    ],
  },
  {
    id: 'ciara-stretchmark-3',
    brand: 'Ciara',
    title: 'Ciara — Stretch Mark Booster Cream 3',
    subtitle: 'UGC and performance insight',
    year: '2025',
    sampleIds: [
      'ciara-stretchmark-3-insight',
      'ciara-stretchmark-3-ugc-1',
    ],
  },
  {
    id: 'ciara-stretchmark-4',
    brand: 'Ciara',
    title: 'Ciara — Stretch Mark Booster Cream 4',
    subtitle: 'Performance insight',
    year: '2025',
    sampleIds: [
      'ciara-stretchmark-4-insight',
    ],
  },
  {
    id: 'nvmee-taurus-1',
    brand: 'NVMEE',
    title: 'NVMEE — Taurus Hair Styler 1',
    subtitle: 'Shared endorsement brief',
    year: '2023',
    sampleIds: [
      'nvmee-taurus-brief',
      'nvmee-taurus-1-ugc-1',
      'nvmee-taurus-1-ugc-2',
    ],
  },
  {
    id: 'nvmee-taurus-2',
    brand: 'NVMEE',
    title: 'NVMEE — Taurus Hair Styler 2',
    subtitle: 'Shared endorsement brief',
    year: '2023',
    sampleIds: [
      'nvmee-taurus-brief',
      'nvmee-taurus-2-ugc-1',
    ],
  },
  {
    id: 'nvmee-taurus-3',
    brand: 'NVMEE',
    title: 'NVMEE — Taurus Hair Styler 3',
    subtitle: 'Shared endorsement brief',
    year: '2023',
    sampleIds: [
      'nvmee-taurus-brief',
      'nvmee-taurus-3-visual-1',
      'nvmee-taurus-3-ugc-1',
    ],
  },
  {
    id: 'nvmee-libra-1',
    brand: 'NVMEE',
    title: 'NVMEE — Libra Hair Styler 1',
    subtitle: 'Endorsement — IG Stories KOL activation',
    year: '2025',
    sampleIds: [
      'nvmee-libra-brief',
      'nvmee-libra-1-insight',
      'nvmee-libra-1-ugc-1',
    ],
  },
  {
    id: 'nvmee-libra-2',
    brand: 'NVMEE',
    title: 'NVMEE — Libra Hair Styler 2',
    subtitle: 'Endorsement — UGC and UGC guide',
    year: '2025',
    sampleIds: [
      'nvmee-libra-brief',
      'nvmee-libra-2-insight',
      'nvmee-libra-2-ugc-1',
      'nvmee-libra-2-ugc-2',
    ],
  },
]

export function getBrandCampaigns(brandName: string): BrandCampaign[] {
  return BRAND_CAMPAIGNS.filter(c => c.brand === brandName).sort(
    (a, b) => Number(b.year) - Number(a.year),
  )
}

// Returns deduplicated samples for a campaign, in definition order
export function getCampaignSamples(campaign: BrandCampaign): Sample[] {
  const idSet = new Set(campaign.sampleIds)
  const seen = new Set<string>()
  const seenContent = new Set<string>()
  const byId = new Map<string, Sample>()

  for (const sectionId of Object.keys(SAMPLES) as SectionId[]) {
    const areas = SAMPLES[sectionId]
    if (!areas) continue
    for (const areaIndex of Object.keys(areas)) {
      for (const sample of areas[Number(areaIndex)] ?? []) {
        if (idSet.has(sample.id) && !seen.has(sample.id)) {
          seen.add(sample.id)
          byId.set(sample.id, sample)
        }
      }
    }
  }

  // Return in campaign definition order, deduplicated by file/url
  const result: Sample[] = []
  for (const id of campaign.sampleIds) {
    const sample = byId.get(id)
    if (!sample) continue
    const contentKey = sample.file ?? sample.url ?? sample.id
    if (seenContent.has(contentKey)) continue
    seenContent.add(contentKey)
    result.push(sample)
  }
  return result
}

// Step each sample belongs to in the workflow
export type WorkflowStep = 'brief' | 'sourcing' | 'negotiation' | 'creative' | 'publishing' | 'reporting'

export function getSampleStep(sample: Sample): WorkflowStep {
  const id = sample.id.toLowerCase()
  if (id.includes('sourcing')) return 'sourcing'
  if (id.includes('ticket') || id.includes('negotia')) return 'negotiation'
  if (id.includes('brief') || id.includes('strategy')) return 'brief'
  if (id.includes('insight') || id.includes('analytic') || id.includes('report')) return 'reporting'
  if (sample.type === 'link') return 'publishing'
  if (id.includes('script') || id.includes('storyline') || id.includes('direction') || id.includes('wardrobe') || id.includes('visual') || id.includes('storyboard')) return 'creative'
  return 'creative'
}

export const WORKFLOW_STEPS: { id: WorkflowStep; label: string; short: string; tiny: string }[] = [
  { id: 'brief',       label: 'Campaign Brief',      short: 'Brief', tiny: 'Brief' },
  { id: 'sourcing',    label: 'Creator Sourcing',     short: 'Sourcing', tiny: 'Source' },
  { id: 'negotiation', label: 'Negotiation',          short: 'Negotiation', tiny: 'Deal' },
  { id: 'creative',    label: 'Creative & Scripts',   short: 'Creative', tiny: 'Create' },
  { id: 'publishing',  label: 'Publishing',           short: 'Publishing', tiny: 'Post' },
  { id: 'reporting',   label: 'Insights & Payment',   short: 'Insights', tiny: 'Insight' },
]
