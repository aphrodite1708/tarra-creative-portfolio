// Headline portfolio stats shown in the hero section.
//
// DRAFT NUMBERS — auto-extracted from the numeric figures written into
// "insight"-type sample descriptions across the whole site (the only samples
// that reliably contain real performance numbers, to avoid double-counting
// the same stats across a brief + insight + UGC trio describing one post).
// Coverage is partial: not every campaign has an insight on file, and phrasing
// varies enough that some real numbers were likely missed. Treat these as a
// first draft — review and replace with final confirmed figures before
// presenting them as settled claims.
export const PORTFOLIO_STATS = {
  totalViews: 215_375_490,
  totalReach: 16_274_451,
  totalLikes: 102_613,
  totalShares: 5_483,
  totalSaves: 6_222,
  totalComments: 3_370,
  distinctBrands: 143,
  totalCampaigns: 315,
  isDraft: true,
}

// High-level product categories covered across the portfolio — not a strict
// per-brand classification, just the breadth of industries represented.
export const PRODUCT_CATEGORIES = [
  'Skincare & Beauty',
  'Makeup & Cosmetics',
  'Haircare',
  'Personal Care & Hygiene',
  'Food, Beverage & Wellness',
  'Baby & Kids',
  'Fashion & Accessories',
  'Finance & Banking',
  'E-commerce',
  'Hospitality & Travel',
  'Tech & Entertainment',
]

// Who the work was done for. Draft wording derived from the brand roster (global FMCG groups such as Unilever
// and L'Oréal, local beauty labels, banks such as BCA, marketplaces such as Lazada); confirm before sign-off.
export const CLIENT_TYPES = [
  'Global FMCG groups',
  'Local beauty brands',
  'Banks & finance',
  'Marketplaces & e-commerce',
  'Travel & entertainment',
]

// "How to read these numbers" note on the home page. Leave empty until you have the final wording; an empty
// string renders nothing. Suggested points: the figures are organic and creator-led (not paid media), the
// creator-management context, and the full-time commitment.
export const CALIBRATION_COPY = ''
