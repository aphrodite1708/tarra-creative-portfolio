import { BRAND_LOGOS } from './brands'
import { BRAND_CAMPAIGNS } from './brandCampaigns'

// Headline portfolio stats shown in the hero section.
//
// VERIFIED 8-9 Dec 2026 against the platform insight screenshots themselves
// (193 files in public/samples, 9 more in an old backup; 53 re-read independently;
// the 26 campaign insights added 9 Dec were read once, by AI, and are not yet double-checked).
// Full working: ~/Documents/portfolio-metrics-audit/Portfolio-Metrics-Verified.xlsx
//  - views / reach are summed per post from what is on screen, duplicates removed
//    (the same post appeared in several files), organic posts only;
//  - reach is a sum of per-post reach, NOT unique accounts;
//  - two Reels (Bio-Oil Dry Skin Gel, Safi Age Defy) show an "includes data from ads"
//    banner, so they are reported separately as ad-supported, never as organic or "paid only";
//  - one TikTok (Glafidsya / Riri) is excluded until it is confirmed as brand work.
export const PORTFOLIO_STATS = {
  totalViews: 10_658_614,
  totalReach: 12_369_903,
  // Posts whose insight screen says the data includes ads
  adSupportedViews: 888_190,
  adSupportedReach: 11_145_560,
  adSupportedPosts: 2,
  totalLikes: 122_509,
  totalShares: 11_068,
  totalSaves: 4_824,
  totalComments: 8_646,
  distinctBrands: Object.keys(BRAND_LOGOS).length,
  totalCampaigns: BRAND_CAMPAIGNS.length,
  isDraft: false,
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
