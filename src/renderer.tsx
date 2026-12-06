import { jsxRenderer } from 'hono/jsx-renderer'
import { ogStaticUrl } from './lib/og'
import { REVIEW_DATE } from './lib/tldr'
import { TAILWIND_CSS_VERSION } from './lib/tailwind-version'
import { DOCTOR_PHOTO } from './pages/doctors'

type RendererProps = {
  title?: string
  fullTitle?: string
  description?: string
  keywords?: string
  canonical?: string
  ogImage?: string
  /** og:image:alt (없으면 페이지 제목) */
  ogImageAlt?: string
  ogType?: 'website' | 'article' | 'profile'
  jsonLd?: any | any[]
  breadcrumb?: Array<{ name: string, url: string }>
  schemaType?: 'Dentist' | 'Article' | 'FAQPage' | 'MedicalWebPage'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  preloadImage?: string
}

export const SITE = {
  name: '대구365치과',
  nameEn: 'DAEGU 365 Dental Clinic',
  url: 'https://daegu365dc.kr',
  phone: '053-357-0365',
  address: '대구광역시 북구 침산로 148 엠브로스퀘어 7층',
  streetAddress: '침산로 148 엠브로스퀘어 7층',
  addressLocality: '북구',
  addressRegion: '대구광역시',
  postalCode: '41545',
  email: 'daegu365dc@naver.com',
  // 네이버 플레이스 좌표 (2026-11-10 확인) — 스키마 geo·geo.position·ICBM 이 이 값을 쓴다
  lat: 35.8894412,
  lng: 128.5913526,
  logo: 'https://daegu365dc.kr/static/images/logo-vertical-gold.png',
  logoHorizontal: 'https://daegu365dc.kr/static/images/logo-horizontal-brown.png',
  founded: '2025',
  // AEO 신선도(freshness) 신호 — 콘텐츠 최종 검토일. 배포 시 갱신.
  // 진료 페이지 화면의 '최종 검수' 날짜(src/lib/tldr.ts REVIEW_DATE)와 스키마 lastReviewed 를 한 값으로 통일
  lastReviewed: REVIEW_DATE,
  sameAs: [
    'https://blog.naver.com/nowhere2721',
    'https://www.instagram.com/daegu365dc_',
    'http://pf.kakao.com/_PGaxmn',
  ]
}

// ============================================================
//  Schema.org Helper Functions (재사용)
// ============================================================

/** 전역 Dentist 스키마 — @id 기반으로 모든 다른 엔티티가 참조 */
export const dentistSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
  "@id": `${SITE.url}/#dentist`,
  "name": SITE.name,
  "alternateName": SITE.nameEn,
  "description": "대구 북구 침산동 대구365치과. 치과공포증 환자를 위한 수면임플란트, 인비절라인 투명교정, VINIQUE 라미네이트 전문 치과. 월·목 21시까지, 주말 진료. 5명의 전문 의료진 협진.",
  "url": SITE.url,
  "telephone": SITE.phone,
  "email": SITE.email,
  "image": [
    `${SITE.url}/static/images/logo-vertical-gold.png`,
    ogStaticUrl('default', {}),
  ],
  "logo": SITE.logo,
  "foundingDate": SITE.founded,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": SITE.streetAddress,
    "addressLocality": SITE.addressLocality,
    "addressRegion": SITE.addressRegion,
    "postalCode": SITE.postalCode,
    "addressCountry": "KR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": SITE.lat,
    "longitude": SITE.lng
  },
  "hasMap": "https://map.kakao.com/?urlX=859220&urlY=667368&urlLevel=3",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Thursday"], "opens": "09:30", "closes": "21:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday","Wednesday","Friday"], "opens": "09:30", "closes": "18:30" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday","Sunday"], "opens": "09:30", "closes": "17:00" }
  ],
  "priceRange": "₩₩",
  "currenciesAccepted": "KRW",
  "paymentAccepted": "Cash, Credit Card",
  "medicalSpecialty": [
    "Dentistry",
    "OrthodonticMedicine",
    "Implantology",
    "PediatricDentistry",
    "Periodontics",
    "Endodontics",
    "Prosthodontics",
    "CosmeticDentistry"
  ],
  "availableService": [
    { "@type": "MedicalProcedure", "name": "수면임플란트", "url": `${SITE.url}/treatments/implant` },
    { "@type": "MedicalProcedure", "name": "VINIQUE 라미네이트", "url": `${SITE.url}/treatments/lamineer` },
    { "@type": "MedicalProcedure", "name": "인비절라인 투명교정", "url": `${SITE.url}/treatments/ortho` },
    { "@type": "MedicalProcedure", "name": "수면치료 시스템", "url": `${SITE.url}/treatments/sleep-therapy` },
    { "@type": "MedicalProcedure", "name": "4단계 무통마취", "url": `${SITE.url}/treatments/painless-anesthesia` },
    { "@type": "MedicalProcedure", "name": "에어플로우 GBT", "url": `${SITE.url}/treatments/airflow-gbt` },
  ],
  "areaServed": [
    { "@type": "City", "name": "대구광역시" },
    { "@type": "AdministrativeArea", "name": "대구 북구" },
    { "@type": "AdministrativeArea", "name": "침산동" },
    { "@type": "AdministrativeArea", "name": "수성구" }
  ],
  "knowsLanguage": ["ko", "en"],
  "slogan": "치과가 두려웠던 의사가 만든, 두려움 없는 치과",
  "numberOfEmployees": { "@type": "QuantitativeValue", "value": 5, "unitText": "전문 의료진" },
  // AI 답변엔진 주제 권위 신호 (2026 AEO) — 검증 가능한 진료 영역만 명시
  "knowsAbout": [
    "수면임플란트", "디지털 가이드 임플란트", "전악 임플란트", "임플란트 재수술",
    "인비절라인 투명교정", "라미네이트", "VINIQUE 라미네이트", "심미보철",
    "치과공포증 진정치료", "4단계 무통마취", "정맥진정(IV sedation)",
    "치주치료", "잇몸치료", "에어플로우 GBT", "Q-ray 형광진단",
    "소아치과", "충치치료", "신경치료", "지르코니아 크라운", "치아미백",
    "원내 디지털 기공실", "통합치의학", "보존치과", "교정치과"
  ],
  // 진료과 계층 엔티티 (2026 AEO) — AI가 "이 치과가 어떤 진료과를 보유하고 누가 담당하는가" 매핑
  "department": [
    {
      "@type": "MedicalClinic", "name": "임플란트·구강외과",
      "medicalSpecialty": "Implantology",
      "availableService": { "@id": `${SITE.url}/treatments/implant#procedure` },
      "physician": { "@id": `${SITE.url}/doctors/kim-seongju#physician` }
    },
    {
      "@type": "MedicalClinic", "name": "치과교정과",
      "medicalSpecialty": "OrthodonticMedicine",
      "availableService": { "@id": `${SITE.url}/treatments/ortho#procedure` },
      "physician": { "@id": `${SITE.url}/doctors/kim-jinduk#physician` }
    },
    {
      "@type": "MedicalClinic", "name": "치과보존과·심미",
      "medicalSpecialty": "Endodontics",
      "availableService": { "@id": `${SITE.url}/treatments/lamineer#procedure` },
      "physician": { "@id": `${SITE.url}/doctors/choi-hyejung#physician` }
    },
    {
      "@type": "MedicalClinic", "name": "치주치료·평생관리",
      "medicalSpecialty": "Periodontics",
      "availableService": { "@id": `${SITE.url}/treatments/perio#procedure` },
      "physician": { "@id": `${SITE.url}/doctors/kim-seongju#physician` }
    },
    {
      "@type": "MedicalClinic", "name": "소아치과",
      "medicalSpecialty": "PediatricDentistry",
      "availableService": { "@id": `${SITE.url}/treatments/pediatric#procedure` },
      "physician": { "@id": `${SITE.url}/doctors/han-jieun#physician` }
    }
  ],
  "sameAs": SITE.sameAs,
  "potentialAction": {
    "@type": "ReserveAction",
    "target": "https://naver.me/GhSIroMf",
    "name": "네이버 예약"
  }
})

/** WebSite 스키마 — 구글 사이트링크 검색박스 노출용 */
export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  "url": SITE.url,
  "name": SITE.name,
  "alternateName": SITE.nameEn,
  "description": "대구 북구 치과 · 수면임플란트 · 인비절라인 · 라미네이트 전문",
  "publisher": { "@id": `${SITE.url}/#dentist` },
  "inLanguage": "ko-KR",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${SITE.url}/dictionary?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
})

/** BreadcrumbList 헬퍼 — 모든 페이지에 박는 빵부스러기 */
export const breadcrumbSchema = (items: Array<{ name: string, url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((it, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": it.name,
    "item": it.url.startsWith('http') ? it.url : `${SITE.url}${it.url}`
  }))
})

/** MedicalProcedure 스키마 — 진료 페이지 17개에 박는 핵심 AEO 스키마 */
export const medicalProcedureSchema = (opts: {
  name: string
  description: string
  slug: string
  bodyLocation?: string
  procedureType?: string
  preparation?: string
  followup?: string
  howPerformed?: string
  indication?: string[]
  cost?: string
  image?: string
  lastReviewed?: string
  reviewedBy?: { name: string; slug: string; position: string }
}) => ({
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": `${SITE.url}/treatments/${opts.slug}#procedure`,
  "name": opts.name,
  "description": opts.description,
  "url": `${SITE.url}/treatments/${opts.slug}`,
  // 신선도 신호 (2026 AEO) — AI가 콘텐츠 최신성을 판단하는 핵심 가중치
  "lastReviewed": opts.lastReviewed || SITE.lastReviewed,
  "dateModified": opts.lastReviewed || SITE.lastReviewed,
  // YMYL 의료 검수 신호 (2026 AEO 핵심) — 전문의가 의학적으로 검수했음을 기계가 읽도록
  ...(opts.reviewedBy && {
    "reviewedBy": {
      "@type": "Physician",
      "@id": `${SITE.url}/doctors/${opts.reviewedBy.slug}#physician`,
      "name": opts.reviewedBy.name,
      "jobTitle": opts.reviewedBy.position,
      "url": `${SITE.url}/doctors/${opts.reviewedBy.slug}`,
      "worksFor": { "@id": `${SITE.url}/#dentist` }
    }
  }),
  ...(opts.image && { "image": opts.image }),
  ...(opts.bodyLocation && { "bodyLocation": opts.bodyLocation }),
  ...(opts.procedureType && { "procedureType": opts.procedureType }),
  ...(opts.preparation && { "preparation": opts.preparation }),
  ...(opts.followup && { "followup": opts.followup }),
  ...(opts.howPerformed && { "howPerformed": opts.howPerformed }),
  ...(opts.indication && opts.indication.length > 0 && {
    "indication": opts.indication.map(i => ({ "@type": "MedicalIndication", "name": i }))
  }),
  ...(opts.cost && {
    "estimatedCost": {
      "@type": "MonetaryAmount",
      "currency": "KRW",
      "value": opts.cost
    }
  }),
  "performer": { "@id": `${SITE.url}/#dentist` },
  "availableService": { "@id": `${SITE.url}/#dentist` }
})

/** 의료진 사진 주소 — 화면(pages/doctors.tsx DOCTOR_PHOTO)과 같은 사람의 사진을 쓴다 (2026-11-10).
 *  R2 파일명이 최혜정↔김진덕 서로 바뀌어 있어 `슬러그.jpg` 를 그대로 쓰면 스키마에 다른 원장 사진이 들어간다. */
export const doctorImageUrl = (slug: string): string => {
  const shown = DOCTOR_PHOTO[slug]
  return `${SITE.url}${shown ? shown.replace(/\.webp$/, '.jpg') : `/r2/images/doctors/${slug}.jpg`}`
}

const parseList = (v: any): string[] => { try { const a = JSON.parse(v || '[]'); return Array.isArray(a) ? a : [] } catch { return [] } }

/** 전문과목 — 화면 학력·경력 목록의 '○○과 전문의' 줄에서 과목명만 추림 (예: '보건복지부 인증 치과보존과 전문의' → '치과보존과') */
export const doctorBoardSpecialties = (doctor: any): string[] =>
  Array.from(new Set([...parseList(doctor?.education), ...parseList(doctor?.career)]
    .map((s) => (String(s).match(/([가-힣]+)\s*전문의/) || [])[1])
    .filter(Boolean))) as string[]

/** 학력·수련 줄에서 기관명만 추림 (예: '경북대학교 치의학전문대학원 석사' → '경북대학교 치의학전문대학원'). 못 찾으면 원문 그대로 */
const institutionOf = (s: string): string =>
  (s.match(/^(?:전\s+)?([가-힣A-Za-z0-9]+(?:대학교|세브란스)(?:\s+(?:치의학전문대학원|치과대학|대학원|치과병원))?)/) || [])[1] || s

/** Physician 스키마 — 원장 프로필 강화 (2026 YMYL 자격 신호 정밀화)
 *  treatmentNames: 진료 슬러그→진료명. 넘기면 상세 화면의 진료 태그와 같은 이름을 knowsAbout 으로 싣는다. */
export const physicianSchema = (doctor: any, treatmentNames?: Record<string, string>) => {
  let education: string[] = []
  let career: string[] = []
  let specialties: string[] = []
  try { education = JSON.parse(doctor.education || '[]') } catch {}
  try { career = JSON.parse(doctor.career || '[]') } catch {}
  try { specialties = JSON.parse(doctor.specialties || '[]') } catch {}

  // 항목을 의미 단위로 분류 — AI가 자격/학위/소속을 정확히 식별하도록
  const isCredential = (s: string) => /전문의|인정의|펠로우|fellow|자격|board/i.test(s)
  const isDegree = (s: string) => /석사|박사|학사|졸업|수료|대학원|대학|레지던트|인턴|residency|master|phd/i.test(s)
  const isMembership = (s: string) => /정회원|학회|협회|위원|member/i.test(s)

  // 출신 교육기관 (학위/수련) → alumniOf. 외래교수·임상교수 줄은 출신 기관이 아니라 직함이므로 제외(2026-11-10)
  const alumni = Array.from(new Set([...education, ...career].filter(isDegree).filter((s) => !/교수/.test(s)).map(institutionOf)))
  // 전문과목(전문의 자격의 과목명) → medicalSpecialty. 예전엔 내부 진료 슬러그(implant 등)가 그대로 들어갔다
  const boardSpecialties = doctorBoardSpecialties(doctor)
  // 화면 진료 태그(진료명) → knowsAbout
  const knows = treatmentNames ? specialties.map((sl) => treatmentNames[sl]).filter(Boolean) : []
  // 학회·협회 정회원 → memberOf (Organization)
  const societies = Array.from(new Set([...education, ...career]
    .filter((s) => /정회원/.test(s))
    .map((s) => (s.match(/(대한[가-힣]+(?:학회|협회))/) || [])[1])
    .filter(Boolean))) as string[]
  // 전문의·인정의 등 자격증 → hasCredential (Certification)
  const certs = [...education, ...career].filter(isCredential)
  // 학회/협회 소속 → memberOf 보조 (텍스트)
  const memberships = career.filter(isMembership)

  const credentials: any[] = []
  certs.forEach(c => {
    // 국가 전문의 자격은 보건복지부, 학회 인정의·펠로우는 해당 학회가 인증
    const isBoardSpecialist = /전문의/.test(c)
    const societyMatch = c.match(/(대한[가-힣]+학회)/)
    credentials.push({
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": isBoardSpecialist ? "Specialist Certification" : "Society Certification",
      "name": c,
      "recognizedBy": isBoardSpecialist
        ? { "@type": "GovernmentOrganization", "name": "보건복지부" }
        : societyMatch
          ? { "@type": "Organization", "name": societyMatch[1] }
          : { "@type": "Organization", "name": "대한치과의사협회" }
    })
  })
  memberships.forEach(m => credentials.push({
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Professional Membership",
    "name": m
  }))

  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE.url}/doctors/${doctor.slug}#physician`,
    "name": doctor.name,
    "jobTitle": doctor.position,
    "description": doctor.philosophy || doctor.message || '',
    "url": `${SITE.url}/doctors/${doctor.slug}`,
    "image": doctorImageUrl(doctor.slug),
    "hasOccupation": {
      "@type": "Occupation",
      "name": "치과의사",
      "occupationalCategory": "치과 전문의"
    },
    "worksFor": { "@id": `${SITE.url}/#dentist` },
    "memberOf": societies.length > 0
      ? [{ "@id": `${SITE.url}/#dentist` }, ...societies.map((n) => ({ "@type": "Organization", "name": n }))]
      : { "@id": `${SITE.url}/#dentist` },
    "medicalSpecialty": boardSpecialties.length > 0 ? boardSpecialties : (specialties.length > 0 ? specialties : ["Dentistry"]),
    ...(knows.length > 0 && { "knowsAbout": knows }),
    ...(alumni.length > 0 && {
      "alumniOf": alumni.map(e => ({ "@type": "EducationalOrganization", "name": e }))
    }),
    ...(credentials.length > 0 && { "hasCredential": credentials }),
    "knowsLanguage": ["ko"]
  }
}

/** VideoObject 스키마 — 원장 인터뷰 영상 */
export const videoObjectSchema = (opts: {
  doctorName: string
  doctorPosition: string
  doctorSlug: string
  description: string
  uploadDate?: string
}) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${SITE.url}/doctors/${opts.doctorSlug}#video`,
  "name": `${opts.doctorName} ${opts.doctorPosition} 인터뷰 — 대구365치과`,
  "description": opts.description,
  "thumbnailUrl": doctorImageUrl(opts.doctorSlug),
  "contentUrl": `${SITE.url}/api/videos/${opts.doctorSlug}`,
  "uploadDate": opts.uploadDate || '2024-12-01',
  "publisher": { "@id": `${SITE.url}/#dentist` },
  "actor": { "@id": `${SITE.url}/doctors/${opts.doctorSlug}#physician` },
  "inLanguage": "ko"
})

/** Article 스키마 — 구글 권장 풀 스펙 (NewsArticle 호환) */
export const articleSchema = (opts: {
  title: string
  description: string
  slug: string
  authorName?: string
  authorSlug?: string
  authorPosition?: string
  publishedTime?: string
  modifiedTime?: string
  image?: string
  keywords?: string
  wordCount?: number
  articleSection?: string
}) => ({
  "@context": "https://schema.org",
  "@type": ["Article", "BlogPosting"],
  "@id": `${SITE.url}/blog/${opts.slug}#article`,
  "headline": opts.title,
  "name": opts.title,
  "description": opts.description,
  "url": `${SITE.url}/blog/${opts.slug}`,
  "image": opts.image ? {
    "@type": "ImageObject",
    "url": opts.image,
    "width": 1200,
    "height": 630
  } : {
    "@type": "ImageObject",
    "url": `${SITE.url}/static/og-default.svg`,
    "width": 1200,
    "height": 630
  },
  "datePublished": opts.publishedTime,
  "dateModified": opts.modifiedTime || opts.publishedTime,
  ...(opts.keywords && { "keywords": opts.keywords }),
  ...(opts.wordCount && { "wordCount": opts.wordCount }),
  ...(opts.articleSection && { "articleSection": opts.articleSection }),
  "author": opts.authorSlug && opts.authorName ? {
    "@type": "Person",
    "@id": `${SITE.url}/doctors/${opts.authorSlug}#physician`,
    "name": opts.authorName,
    "jobTitle": opts.authorPosition || '치과의사',
    "worksFor": { "@type": "Dentist", "@id": `${SITE.url}/#dentist`, "name": SITE.name },
    "url": `${SITE.url}/doctors/${opts.authorSlug}`
  } : {
    "@type": "Organization",
    "@id": `${SITE.url}/#dentist`,
    "name": SITE.name,
    "url": SITE.url
  },
  "publisher": {
    "@type": "Organization",
    "@id": `${SITE.url}/#dentist`,
    "name": SITE.name,
    "logo": { "@type": "ImageObject", "url": SITE.logo, "width": 600, "height": 60 }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${SITE.url}/blog/${opts.slug}`
  },
  "isAccessibleForFree": true,
  "inLanguage": "ko-KR"
})

/** 비포애프터 케이스 스키마 — PFWE-COLUMN-CASE-SEO B절 (2026-10-03)
 *  MedicalWebPage(about → MedicalProcedure @id, reviewedBy → 원장 @id, lastReviewed) + 공개 사진 ImageObject.
 *  Review/Rating 없음. (기존 'MedicalCaseStudy' 는 schema.org 에 없는 타입이라 제거) */
export const caseStudySchema = (opts: {
  id: number
  title: string
  description: string
  beforeImage?: string
  afterImage?: string
  beforeAlt?: string
  afterAlt?: string
  doctorName?: string
  doctorSlug?: string
  reviewerName?: string
  reviewerSlug?: string
  treatmentName?: string
  treatmentSlug?: string
  createdAt?: string
  updatedAt?: string
}) => {
  const url = `${SITE.url}/before-after/${opts.id}`
  const abs = (u: string) => u.startsWith('http') ? u : `${SITE.url}${u}`
  const images: any[] = []
  if (opts.beforeImage) images.push({ "@type": "ImageObject", "contentUrl": abs(opts.beforeImage), "caption": opts.beforeAlt || `${opts.treatmentName || opts.title} 치료 전` })
  if (opts.afterImage) images.push({ "@type": "ImageObject", "contentUrl": abs(opts.afterImage), "caption": opts.afterAlt || `${opts.treatmentName || opts.title} 치료 후` })
  const revSlug = opts.reviewerSlug || opts.doctorSlug
  const revName = opts.reviewerName || opts.doctorName
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    "url": url,
    "name": opts.title,
    "description": opts.description,
    "inLanguage": "ko-KR",
    "isPartOf": { "@id": `${SITE.url}/#website` },
    "publisher": { "@id": `${SITE.url}/#dentist` },
    "datePublished": opts.createdAt,
    "dateModified": opts.updatedAt || opts.createdAt,
    ...(opts.updatedAt || opts.createdAt ? { "lastReviewed": String(opts.updatedAt || opts.createdAt).slice(0, 10) } : {}),
    ...(revSlug && revName ? { "reviewedBy": { "@type": "Physician", "@id": `${SITE.url}/doctors/${revSlug}#physician`, "name": revName, "url": `${SITE.url}/doctors/${revSlug}` } } : {}),
    "specialty": { "@type": "MedicalSpecialty", "name": "Dentistry" },
    ...(opts.treatmentName && opts.treatmentSlug ? { "about": { "@type": "MedicalProcedure", "@id": `${SITE.url}/treatments/${opts.treatmentSlug}#procedure`, "name": opts.treatmentName, "url": `${SITE.url}/treatments/${opts.treatmentSlug}` } } : {}),
    "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".case-summary"] },
    ...(images.length ? { "image": images, "primaryImageOfPage": images[0] } : {}),
  }
}

/** HowTo 스키마 — 진료 PROCESS 단계를 AI/구글이 "절차 가이드"로 인식 (2026 AEO 핵심)
 *  AI 답변엔진이 "임플란트 어떻게 진행돼요?" 같은 질문에 단계별로 인용하기 쉬워짐 */
export const howToSchema = (opts: {
  name: string
  description?: string
  slug: string
  steps: Array<{ name: string, text: string }>
  totalTime?: string  // ISO 8601 duration, 예: "P3M" (3개월)
  image?: string
}) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${SITE.url}/treatments/${opts.slug}#howto`,
  "name": opts.name,
  ...(opts.description && { "description": opts.description }),
  ...(opts.image && { "image": opts.image }),
  ...(opts.totalTime && { "totalTime": opts.totalTime }),
  "step": opts.steps.map((s, i) => ({
    "@type": "HowToStep",
    "position": i + 1,
    "name": s.name,
    "text": s.text,
    "url": `${SITE.url}/treatments/${opts.slug}#step-${i + 1}`
  })),
  "supply": { "@id": `${SITE.url}/#dentist` },
  "inLanguage": "ko-KR"
})

/** Speakable 스키마 — 음성비서/AI가 "소리내어 읽을" 핵심 문장 지정 (2026 voice AEO)
 *  cssSelector 로 지정된 영역을 AI가 우선 발췌 */
export const speakableSchema = (opts: {
  url: string
  cssSelectors?: string[]
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${opts.url}#speakable`,
  "url": opts.url,
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": opts.cssSelectors && opts.cssSelectors.length > 0
      ? opts.cssSelectors
      : [".tldr-answer", "h1"]
  },
  "inLanguage": "ko-KR"
})

// ============================================================
//  Renderer
// ============================================================

export const renderer = jsxRenderer(({
  children, title, fullTitle, description, keywords, canonical, ogImage, ogImageAlt,
  ogType, jsonLd, breadcrumb, publishedTime, modifiedTime, author,
  robots, preloadImage, immersive,
  naverVerify: nv, googleVerify: gv, msVerify: mv
}: any, c: any) => {
  // 환경변수 우선, props fallback (wrangler secret put 으로 한 번에 박기 위함)
  const env = (c?.env || {}) as any
  const naverVerify = nv || env.NAVER_SITE_VERIFICATION || ''
  const googleVerify = gv || env.GOOGLE_SITE_VERIFICATION || ''
  const msVerify = mv || env.MS_SITE_VERIFICATION || ''
  // 관리자 화면(/admin, /admin/*, 로그인 포함)에는 Clarity(화면 녹화)를 넣지 않는다 — 상담 내역 녹화 방지 (2026-12-06)
  const reqPath: string = c?.req?.path || ''
  const isAdminPath = reqPath === '/admin' || reqPath.startsWith('/admin/')

  // fullTitle: 병원명이 이미 들어간 제목(예: '수성구에서 대구365치과 가는 길·…') — 접미사 없이 그대로 쓴다
  // 2026-10-14: title 에 이미 ' | 대구365치과' 가 붙어 오면 다시 붙이지 않는다 (진료 상세 '… | 대구365치과 | 대구365치과' 중복 원인)
  const brandSuffix = ` | ${SITE.name}`
  const pageTitle = fullTitle || (title ? (title.endsWith(brandSuffix) ? title : `${title}${brandSuffix}`) : `${SITE.name} | 대구 북구 치과 · 수면임플란트 · 인비절라인 전문`)
  const pageDesc = description || '대구 북구 침산동 대구365치과. 치과공포증 환자를 위한 수면임플란트, 인비절라인, 라미네이트 전문. 월·목 21시까지, 주말 진료.'
  const pageKw = keywords || '대구치과,대구365치과,침산동치과,북구치과,수면임플란트,인비절라인,라미네이트,대구임플란트,수성구치과,대구교정,투명교정,치과공포증'
  const pageCanonical = canonical || SITE.url
  const pageOg = ogImage || ogStaticUrl('default', {})
  const pageOgType = ogType || 'website'

  // 모든 페이지에 박는 기본 스키마: Dentist + WebSite (전역 1회씩)
  const baseSchemas: any[] = [dentistSchema(), websiteSchema()]

  // breadcrumb 자동 추가
  if (breadcrumb && Array.isArray(breadcrumb) && breadcrumb.length > 0) {
    baseSchemas.push(breadcrumbSchema(breadcrumb))
  }

  // 페이지별 추가 스키마
  const pageSchemas: any[] = []
  if (jsonLd) {
    if (Array.isArray(jsonLd)) pageSchemas.push(...jsonLd)
    else pageSchemas.push(jsonLd)
  }

  return (
    <html lang="ko">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5, user-scalable=yes" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="keywords" content={pageKw} />
        <meta name="robots" content={robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"} />
        <meta name="googlebot" content={robots || "index, follow, max-image-preview:large, max-snippet:-1"} />
        <meta name="bingbot" content={robots || "index, follow"} />
        <meta name="yeti" content={robots || "index, follow"} />
        {naverVerify && <meta name="naver-site-verification" content={naverVerify} />}
        {googleVerify && <meta name="google-site-verification" content={googleVerify} />}
        {msVerify && <meta name="msvalidate.01" content={msVerify} />}
        <meta name="author" content={author || SITE.name} />
        <meta name="publisher" content={SITE.name} />
        <meta name="theme-color" content="#6b4c2a" />
        <meta name="format-detection" content="telephone=yes,address=yes,email=yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content={SITE.name} />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Geo / Region (네이버·로컬검색용) */}
        <meta name="geo.region" content="KR-27" />
        <meta name="geo.placename" content="대구광역시 북구 침산동" />
        <meta name="geo.position" content={`${SITE.lat};${SITE.lng}`} />
        <meta name="ICBM" content={`${SITE.lat}, ${SITE.lng}`} />

        <link rel="canonical" href={pageCanonical} />
        <link rel="alternate" hreflang="ko-KR" href={pageCanonical} />
        <link rel="alternate" hreflang="x-default" href={pageCanonical} />
        <link rel="alternate" type="application/rss+xml" title="대구365치과 블로그 RSS" href={`${SITE.url}/rss.xml`} />

        {/* OpenGraph */}
        <meta property="og:type" content={pageOgType} />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={pageCanonical} />
        <meta property="og:image" content={pageOg} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={ogImageAlt || pageTitle} />
        <meta property="og:locale" content="ko_KR" />
        {pageOgType === 'article' && publishedTime && (
          <meta property="article:published_time" content={publishedTime} />
        )}
        {pageOgType === 'article' && modifiedTime && (
          <meta property="article:modified_time" content={modifiedTime} />
        )}
        {pageOgType === 'article' && author && (
          <meta property="article:author" content={author} />
        )}

        {/* Business contact (페이스북 비즈니스용) */}
        <meta property="business:contact_data:street_address" content={SITE.streetAddress} />
        <meta property="business:contact_data:locality" content={SITE.addressLocality} />
        <meta property="business:contact_data:region" content={SITE.addressRegion} />
        <meta property="business:contact_data:postal_code" content={SITE.postalCode} />
        <meta property="business:contact_data:country_name" content="South Korea" />
        <meta property="business:contact_data:phone_number" content={SITE.phone} />
        <meta property="business:contact_data:email" content={SITE.email} />
        <meta property="business:contact_data:website" content={SITE.url} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={pageOg} />
        <meta name="twitter:image:alt" content={ogImageAlt || pageTitle} />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico?v=fav20261014" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png?v=fav20261014" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png?v=fav20261014" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png?v=fav20261014" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=fav20261014" />
        <link rel="manifest" href="/manifest.webmanifest" />

        {/* LCP 이미지 preload (F2 페이지 경험 — 핵심 리소스 힌트) */}
        {preloadImage && <link rel="preload" as="image" href={preloadImage} fetchpriority="high" />}

        {/* Fonts */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin="" />
        <link rel="stylesheet" as="style" crossorigin="" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />

        {/* Icons (Tailwind 는 빌드 CSS — head 끝에서 로드) */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="/static/styles.css" rel="stylesheet" />
        {immersive && <link href="/static/immersive.css?v=9f22b555f8" rel="stylesheet" />}

        {/* JSON-LD: 전역 (Dentist + WebSite + Breadcrumb) + 페이지별 */}
        {baseSchemas.map((s) => (
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(s).replace(/</g, '\\u003c')}} />
        ))}
        {pageSchemas.map((s) => (
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(s).replace(/</g, '\\u003c')}} />
        ))}
      {/* GA4 */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZLNLY4JWXR"></script>
      <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-ZLNLY4JWXR',{anonymize_ip:true});" }} />
      {!isAdminPath && <script dangerouslySetInnerHTML={{ __html: '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","yc7wel27et");' }} />}
      <script defer src="https://pf-dashboard-2nt.pages.dev/beacon.js"></script>
      {/* Tailwind 빌드 CSS: CDN이 마지막에 주입하던 유틸리티 우선순위를 유지하려고 head 끝에서 로드. ?v= 는 내용 해시(css:build 가 자동 갱신) */}
      <link rel="stylesheet" href={`/static/tailwind.css?v=${TAILWIND_CSS_VERSION}`} />
      </head>
      <body class="bg-ivory text-brown-900">
        {children}
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script src="/static/app.js"></script>
        {immersive && <>
          <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
          <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
          <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
          <script src="/static/immersive.js?v=a7684dcd12" defer></script>
        </>}
      </body>
    </html>
  )
})
