import {
  LayoutTemplate,
  Briefcase,
  ShoppingBag,
  FileText,
  Newspaper,
  Users,
  BarChart3,
  Mail,
  Sparkles,
  Store,
  Globe,
  Search,
  FormInput,
  Image,
  Palette,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const modules = [
  {
    icon: Sparkles,
    name: 'AI Website Builder',
    desc: 'Describe your business in plain language. Get a complete, editable, SEO-optimized site in minutes.',
    color: 'brand',
  },
  {
    icon: LayoutTemplate,
    name: 'Portfolio Builder',
    desc: 'Showcase work with case studies, galleries, and contact forms tuned for creatives.',
    color: 'accent',
  },
  {
    icon: Briefcase,
    name: 'Business Website',
    desc: 'Service pages, testimonials, team, and pricing — everything a modern business needs.',
    color: 'gold',
  },
  {
    icon: LayoutTemplate,
    name: 'Landing Page Builder',
    desc: 'Conversion-optimized, A/B-testable landing pages with form capture and analytics.',
    color: 'brand',
  },
  {
    icon: FileText,
    name: 'CMS',
    desc: 'Structured content types, fields, and relationships — no plugins, no maintenance.',
    color: 'accent',
  },
  {
    icon: Newspaper,
    name: 'Blog',
    desc: 'Built-in writing editor with AI drafts, SEO scoring, and RSS — publish in one click.',
    color: 'gold',
  },
  {
    icon: Store,
    name: 'E-commerce',
    desc: 'Products, checkout, taxes, and shipping — powered by Stripe and SSLCommerz.',
    color: 'brand',
  },
  {
    icon: FormInput,
    name: 'Form Builder',
    desc: 'Drag-and-drop fields, conditional logic, webhooks, and CRM sync — no code.',
    color: 'accent',
  },
  {
    icon: Users,
    name: 'Team Collaboration',
    desc: 'Organizations, roles, live cursors, comments, and version history.',
    color: 'gold',
  },
  {
    icon: BarChart3,
    name: 'Analytics',
    desc: 'Traffic, funnels, conversions, heatmaps, and A/B tests — privacy-first.',
    color: 'brand',
  },
  {
    icon: Mail,
    name: 'CRM & Marketing',
    desc: 'Leads, pipelines, email campaigns, and automations — all in one workspace.',
    color: 'accent',
  },
  {
    icon: Globe,
    name: 'Domain Management',
    desc: 'Connect, purchase, DNS, SSL, and redirects — managed from one dashboard.',
    color: 'gold',
  },
  {
    icon: Search,
    name: 'SEO Tools',
    desc: 'Real-time SEO scoring, schema, sitemaps, and AI meta descriptions.',
    color: 'brand',
  },
  {
    icon: LayoutTemplate,
    name: 'Template Marketplace',
    desc: 'Buy and sell premium templates. Creators keep 70% of every sale.',
    color: 'accent',
  },
  {
    icon: Palette,
    name: 'Theme Designer',
    desc: 'Brand-aware color, type, and component tokens — synced across every page.',
    color: 'gold',
  },
  {
    icon: Image,
    name: 'File Manager',
    desc: 'Cloudinary-powered media library with on-the-fly transforms and CDN delivery.',
    color: 'brand',
  },
]

const colorMap: Record<string, string> = {
  brand: 'border-brand-500/30 bg-brand-500/10 text-brand-300',
  accent: 'border-accent-500/30 bg-accent-500/10 text-accent-300',
  gold: 'border-gold-500/30 bg-gold-500/10 text-gold-300',
}

export function Modules() {
  return (
    <section id="modules" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="One platform, every module"
          title={<>Everything you need to <span className="text-gradient">build & grow</span></>}
          description="Stop juggling five subscriptions. LaunchForge AI unifies the builder, CMS, CRM, marketing, analytics, and commerce into a single, AI-native workspace."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <Reveal key={m.name} index={i % 4}>
              <div className="card-hover group h-full p-5">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${colorMap[m.color]}`}>
                  <m.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{m.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
