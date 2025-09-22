
# Sanity CMS Integration Guide
# NAACP Saint Lucie County Branch Website

This guide explains how to integrate the Sanity CMS schema with your React website to manage dynamic content.

## 📋 Schema Overview

The `sanity-schema.js` file includes schemas for:

### **Leadership & Organization**
- **Executive Board** - President, Vice Presidents, Secretary, Treasurer, etc.
- **Standing Committees** - All 16 NAACP committees with chairs and descriptions
- **Past Presidents** - Historical leadership with achievements and tenures

### **Events Management**
- **Calendar Events** - Specific dated events with full details
- **Recurring Events** - Monthly meetings and regular programs
- **Event Categories** - Organized event types with colors

### **News & Content**
- **News Articles** - Original chapter content
- **External News Links** - Curated external articles
- **Press Releases** - Official chapter statements
- **News Categories** - Content organization system

## 🚀 Setup Instructions

### 1. Create Sanity Project
```bash
npm create sanity@latest
cd your-sanity-project
```

### 2. Install Dependencies
```bash
npm install @sanity/client @sanity/image-url
```

### 3. Add Schema
- Copy `sanity-schema.js` content to `schemas/index.js` in your Sanity project
- Update your `sanity.config.js` with the configuration shown in the schema file

### 4. Deploy Sanity Studio
```bash
npm run deploy
```

## 🔗 React Website Integration

### Install Sanity Client in React Project
```bash
npm install @sanity/client @sanity/image-url
```

### Create Sanity Client
Create `client/src/lib/sanity.ts`:

```typescript
import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-05-03',
})

const builder = imageUrlBuilder(client)
export const urlFor = (source: any) => builder.image(source)
```

### Example Data Fetching Functions
Create `client/src/lib/sanityQueries.ts`:

```typescript
import {client} from './sanity'

// Leadership Team
export async function getExecutiveBoard() {
  return client.fetch(`
    *[_type == "executiveBoard" && isActive == true] | order(displayOrder asc) {
      _id,
      position,
      name,
      initials,
      email,
      tenure,
      description,
      photo,
      displayOrder
    }
  `)
}

// Standing Committees
export async function getActiveCommittees() {
  return client.fetch(`
    *[_type == "standingCommittee" && isActive == true] | order(name asc) {
      _id,
      name,
      chair,
      coChair,
      description,
      icon,
      contactEmail,
      meetingSchedule
    }
  `)
}

// Past Presidents
export async function getPastPresidents() {
  return client.fetch(`
    *[_type == "pastPresident"] | order(chronologicalOrder asc) {
      _id,
      name,
      tenure,
      achievements,
      photo,
      isCurrent
    }
  `)
}

// Calendar Events
export async function getUpcomingEvents() {
  return client.fetch(`
    *[_type == "calendarEvent" && isPublic == true && date >= now()] | order(date asc) {
      _id,
      title,
      slug,
      description,
      date,
      endDate,
      location,
      address,
      category->{name, color},
      tags,
      capacity,
      currentRSVPs,
      contactInfo,
      contactEmail,
      rsvpRequired,
      isFeatured,
      eventImage
    }
  `)
}

// News Articles
export async function getLatestNews(limit = 10) {
  return client.fetch(`
    *[_type == "newsArticle" && isPublished == true] | order(publishDate desc) [0...${limit}] {
      _id,
      title,
      slug,
      excerpt,
      author,
      publishDate,
      category->{name, color},
      featuredImage,
      readTime,
      tags,
      isFeatured
    }
  `)
}

// External News
export async function getExternalNews(limit = 6) {
  return client.fetch(`
    *[_type == "externalNews" && isRelevant == true] | order(curatedDate desc) [0...${limit}] {
      _id,
      title,
      excerpt,
      externalUrl,
      source,
      author,
      publishDate,
      category->{name, color},
      readTime,
      tags
    }
  `)
}

// Press Releases
export async function getPressReleases(limit = 6) {
  return client.fetch(`
    *[_type == "pressRelease" && isPublished == true] | order(releaseDate desc) [0...${limit}] {
      _id,
      title,
      slug,
      excerpt,
      releaseDate,
      category->{name, color},
      contactPerson,
      contactEmail
    }
  `)
}
```

## 🔄 Converting Static Components to Dynamic

### 1. Update About Page (Executive Board)
Replace the static `leadershipTeam` array in `client/src/pages/about.tsx`:

```typescript
import { getExecutiveBoard, getActiveCommittees } from '@/lib/sanityQueries'
import { useEffect, useState } from 'react'

export default function About() {
  const [leadershipTeam, setLeadershipTeam] = useState([])
  const [standingCommittees, setStandingCommittees] = useState([])

  useEffect(() => {
    getExecutiveBoard().then(setLeadershipTeam)
    getActiveCommittees().then(setStandingCommittees)
  }, [])

  // Rest of component remains the same
}
```

### 2. Update History Page (Past Presidents)
Replace the static `pastPresidents` array in `client/src/pages/history.tsx`:

```typescript
import { getPastPresidents } from '@/lib/sanityQueries'
import { urlFor } from '@/lib/sanity'

export default function History() {
  const [pastPresidents, setPastPresidents] = useState([])

  useEffect(() => {
    getPastPresidents().then(setPastPresidents)
  }, [])

  // Update the JSX to use urlFor for images:
  // <img src={urlFor(president.photo).width(300).height(300).url()} />
}
```

### 3. Update Events Page
Replace static events in `client/src/pages/upcoming-events.tsx`:

```typescript
import { getUpcomingEvents } from '@/lib/sanityQueries'

export default function UpcomingEvents() {
  const [calendarEvents, setCalendarEvents] = useState([])

  useEffect(() => {
    getUpcomingEvents().then(setCalendarEvents)
  }, [])

  // Convert events to calendar format and update

### 2. Update History Page (Past Presidents)
Replace the static `pastPresidents` array in `client/src/pages/history.tsx`:

```typescript
import { getPastPresidents } from '@/lib/sanityQueries'
import { urlFor } from '@/lib/sanity'

export default function History() {
  const [pastPresidents, setPastPresidents] = useState([])

  useEffect(() => {
    getPastPresidents().then(setPastPresidents)
  }, [])

  // Update the JSX to use urlFor for images:
  // <img src={urlFor(president.photo).width(300).height(300).url()} />
}
```

### 3. Update Events Page
Replace static events in `client/src/pages/upcoming-events.tsx`:

```typescript
import { getUpcomingEvents } from '@/lib/sanityQueries'

export default function UpcomingEvents() {
  const [calendarEvents, setCalendarEvents] = useState([])

  useEffect(() => {
    getUpcomingEvents().then(setCalendarEvents)
  }, [])

  // Convert Sanity events to calendar format
  const formattedEvents = calendarEvents.map(event => ({
    ...event,
    date: new Date(event.date),
    category: event.category?.name || 'General'
  }))
}
```

### 4. Update News Page
Replace static news in `client/src/pages/news.tsx`:

```typescript
import { getLatestNews, getExternalNews, getPressReleases } from '@/lib/sanityQueries'

export default function News() {
  const [featuredNews, setFeaturedNews] = useState(null)
  const [newsArticles, setNewsArticles] = useState([])
  const [externalNews, setExternalNews] = useState([])
  const [pressReleases, setPressReleases] = useState([])

  useEffect(() => {
    getLatestNews().then(articles => {
      const featured = articles.find(article => article.isFeatured)
      setFeaturedNews(featured || articles[0])
      setNewsArticles(articles.filter(article => !article.isFeatured))
    })
    
    getExternalNews().then(setExternalNews)
    getPressReleases().then(setPressReleases)
  }, [])
}
```

## 🎨 Advanced Features

### Real-time Updates
For real-time content updates, add Sanity's live preview:

```typescript
import {client} from './sanity'

// Enable live queries in development
const liveClient = client.withConfig({
  useCdn: false,
  perspective: 'published'
})

export function useLiveQuery(query: string, params?: any) {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    const subscription = liveClient.listen(query, params).subscribe(update => {
      setData(update.result)
    })
    
    return () => subscription.unsubscribe()
  }, [query])
  
  return data
}
```

### Image Optimization
Optimize images from Sanity:

```typescript
import { urlFor } from '@/lib/sanity'

// Usage in components
<img 
  src={urlFor(image)
    .width(800)
    .height(600)
    .fit('crop')
    .auto('format')
    .url()} 
  alt="Description"
/>
```

### SEO Optimization
Add meta fields to content types for better SEO:

```javascript
// Add to any content type in schema
{
  name: 'seo',
  title: 'SEO Settings',
  type: 'object',
  fields: [
    {
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      validation: Rule => Rule.max(60)
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      validation: Rule => Rule.max(160)
    },
    {
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image'
    }
  ]
}
```

## 📝 Content Management Workflow

### 1. Initial Data Migration
1. Create categories first (Event Categories, News Categories)
2. Add Executive Board members
3. Set up Standing Committees
4. Add Past Presidents in chronological order
5. Create initial events and news content

### 2. Regular Content Updates
- **Events**: Add new events as they're planned
- **News**: Curate external articles and create original content
- **Press Releases**: Publish official statements
- **Leadership**: Update when positions change

### 3. Content Moderation
- Use `isPublished` flags to control content visibility
- Use `isActive` for committees and leadership
- Use `isRelevant` for external news curation

## 🔧 Environment Variables

Add to your React project's `.env` file:

```
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2023-05-03
```

Update `client/src/lib/sanity.ts`:

```typescript
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET,
  useCdn: true,
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION,
})
```

## 🚀 Deployment Considerations

### 1. Build-time Data Fetching
For better performance, consider fetching some data at build time:

```typescript
// In a build script or static generation
export async function getStaticProps() {
  const [
    executiveBoard,
    committees,
    pastPresidents
  ] = await Promise.all([
    getExecutiveBoard(),
    getActiveCommittees(),
    getPastPresidents()
  ])

  return {
    props: {
      executiveBoard,
      committees,
      pastPresidents
    }
  }
}
```

### 2. Caching Strategy
- Use Sanity's CDN for production
- Implement client-side caching for frequently accessed data
- Consider service workers for offline functionality

### 3. Content Webhooks
Set up webhooks in Sanity to trigger rebuilds when content changes:
1. Go to Sanity Studio → API → Webhooks
2. Add your deployment webhook URL
3. Configure for content types that should trigger rebuilds

## 🎯 Key Benefits

### For Content Managers
- **User-friendly interface** for non-technical users
- **Rich text editing** with media support
- **Preview functionality** before publishing
- **Version control** for content changes
- **Collaborative editing** with multiple users

### For Developers
- **Type-safe queries** with TypeScript
- **Real-time updates** with live queries
- **Flexible content modeling** with references
- **Image optimization** built-in
- **API-first** architecture

### for Website Performance
- **CDN-delivered content** for fast loading
- **Optimized images** with automatic formats
- **Incremental builds** with webhooks
- **Cached queries** for better performance

## 📞 Support & Resources

- **Sanity Documentation**: https://www.sanity.io/docs
- **React Integration**: https://www.sanity.io/docs/js-client
- **Image Optimization**: https://www.sanity.io/docs/image-url
- **Live Queries**: https://www.sanity.io/docs/realtime-updates

## 🔍 Next Steps

1. **Set up Sanity project** with the provided schema
2. **Install Sanity client** in your React project
3. **Create data fetching functions** using the examples
4. **Update components** one by one to use dynamic data
5. **Test content management** workflow
6. **Deploy and set up webhooks** for automatic updates

This CMS setup will give you complete control over your website content while maintaining the beautiful design and functionality you've already built!