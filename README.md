# Lateef Salam - Personal Engineering Blog

A professional engineering blog built with Next.js 14, Tailwind CSS, and MDX.

## Features

- **Modern Tech Stack**: Next.js 16, React 19, Tailwind CSS 3, TypeScript
- **Dark Mode**: Default dark theme with light mode toggle
- **MDX Blog Posts**: Write blog posts in Markdown with React components
- **Tag Filtering**: Filter blog posts by technology tags
- **Reading Time**: Automatic reading time estimation for posts
- **SEO Optimized**: Meta tags and Open Graph tags on all pages
- **Responsive Design**: Mobile-first responsive design
- **Professional Theme**: Deep slate background with cyan/teal accents

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with navigation and footer
│   ├── page.tsx            # Home page with hero section
│   ├── blog/
│   │   ├── page.tsx        # Blog listing with tag filtering
│   │   └── [slug]/
│   │       └── page.tsx    # Individual blog post pages
│   ├── projects/
│   │   └── page.tsx        # Projects showcase
│   ├── about/
│   │   └── page.tsx        # About page with contact form
│   └── api/
│       └── posts/
│           └── route.ts    # API route for blog posts
├── components/
│   ├── Navigation.tsx      # Navigation header with theme toggle
│   ├── Footer.tsx          # Site footer
│   ├── ThemeProvider.tsx   # Dark/light mode context
│   └── MDXContent.tsx      # MDX content renderer with custom styling
├── content/
│   └── blog/               # MDX blog posts
├── lib/
│   └── blog.ts             # Blog post utilities
└── public/                 # Static assets

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Pages

- **Home** (`/`) - Hero section with name, title, bio, and recent posts
- **Blog** (`/blog`) - Blog listing with tag filtering
- **Blog Post** (`/blog/[slug]`) - Individual post with MDX content
- **Projects** (`/projects`) - Showcase of 6 engineering projects
- **About** (`/about`) - Professional background, certifications, skills, contact form

## Blog Posts

All blog posts are located in `content/blog/` as MDX files. Each post requires frontmatter:

\`\`\`mdx
---
title: 'Post Title'
date: 'Month Day, Year'
excerpt: 'Brief description'
tags: ['tag1', 'tag2']
---

Post content here...
\`\`\`

## Technologies

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 3
- **Content**: MDX with next-mdx-remote
- **Typography**: @tailwindcss/typography
- **Reading Time**: reading-time
- **Frontmatter**: gray-matter

## Customization

### Update Personal Details

Edit the content in:
- `app/layout.tsx` - Site metadata
- `app/page.tsx` - Hero section text
- `app/about/page.tsx` - Professional background and certifications
- `app/projects/page.tsx` - Project descriptions

### Add Blog Posts

1. Create a new `.mdx` file in `content/blog/`
2. Add frontmatter with title, date, excerpt, and tags
3. Write your content in Markdown
4. The post will automatically appear in the blog listing

### Modify Theme Colors

Edit `tailwind.config.ts` to change the color scheme. The current theme uses:
- Deep slate backgrounds (`slate-900`, `slate-800`)
- Cyan/teal accents (`primary-400`, `primary-500`)

## License

MIT

## Author

Lateef Salam - Senior SRE & Platform Engineer
