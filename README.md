# My Gallery - Cyberpunk Comic Portfolio

![App Preview](https://imgix.cosmicjs.com/9afef6e0-4b55-11f1-a046-e704a6bcc8b5-autopilot-photo-1593642632559-0c6d3fc62b89-1778296646982.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A stunning Next.js portfolio application for showcasing AI-generated comics with a cyberpunk aesthetic, built with [Cosmic](https://www.cosmicjs.com) CMS.

## Features

- 🎨 Cyberpunk neon design with blue/purple gradients
- 📖 Comics showcase with cover art
- 📑 Chapter navigation with summaries
- 🎬 Panel-by-panel comic reader
- 👤 Character profile pages
- ⚡ Server-side rendering for fast loads
- 📱 Fully responsive design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69fea6b5a963c4f5f0d9e53f&clone_repository=69fea82da963c4f5f0d9e5b5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a photography portfolio with photo galleries, collections, an about section, and client testimonials."

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Gallery". The content is managed in Cosmic CMS with the following object types: characters, comics, chapters, panels. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Headless CMS integration
- **Bun** - Fast package manager

## Getting Started

### Prerequisites

- Bun installed
- Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all comics with characters
const response = await cosmic.objects
  .find({ type: 'comics' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

The app integrates with 4 content types: Comics, Chapters, Panels, and Characters - all connected via object relationships in Cosmic.

## Deployment Options

- **Vercel** - Recommended for Next.js
- **Netlify** - Alternative deployment

Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`

<!-- README_END -->