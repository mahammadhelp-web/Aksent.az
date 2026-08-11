# 🟨 Accent Az – Frontend Map (Next.js App Router)

```
/app
  ├── layout.tsx
  ├── page.tsx             ⟵ Home (SSG)
  ├── about
  │   └── page.tsx         ⟵ About Us (SSG)
  ├── services
  │   ├── page.tsx         ⟵ Services index (SSG)
  │   └── [slug]
  │       └── page.tsx     ⟵ Service detail (SSG/ISR)
  ├── portfolio
  │   ├── page.tsx         ⟵ Projects index (SSG)
  │   └── [slug]
  │       └── page.tsx     ⟵ Project detail (SSG/ISR)
  ├── blog
  │   ├── page.tsx         ⟵ Blog index
  │   └── [slug]
  │       └── page.tsx     ⟵ Blog detail
  ├── terms
  │   └── page.tsx         ⟵ Legal Page
  └── not-found.tsx
```

### 🧩 Reusable Components (shared/ui/)

* Hero.tsx
* SectionIntro.tsx (section adı olan kiçik text + title + subtitle)
* StatsCards.tsx
* Gallery.tsx
* ServicesCards.tsx
* ProjectsCards.tsx
* StepCards.tsx
* ValueCards.tsx
* CTABlock.tsx
* FAQ.tsx
* Footer.tsx

### 🔌 API Fetch Util

* fetchFromStrapi(path, populate?)
* getSingleType(type)
* getCollectionType(type, filters?)

### 🌐 SSR vs SSG

* SSG: `/`, `/services`, `/portfolio`, `/blog`, `/about`, `/terms`
* ISR (on-demand revalidation): `/services/[slug]`, `/portfolio/[slug]`, `/blog/[slug]`
