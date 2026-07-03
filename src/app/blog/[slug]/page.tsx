import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  MessageSquare,
  Share2,
  MessageCircle,
  Tag,
} from "lucide-react"
import { blogPosts } from "@/data/blogs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, width: 1200, height: 630 }],
    },
  }
}

function renderContent(content: string) {
  const sections = content.split("## ").filter(Boolean)

  return sections.map((section, index) => {
    const lines = section.trim().split("\n")
    const heading = lines[0].trim()
    const body = lines.slice(1).join("\n").trim()

    if (index === 0 && !heading.startsWith("#")) {
      return (
        <div key={index}>
          {body.split("\n").map((p, i) => (
            <p key={i} className="text-base leading-relaxed mb-4">
              {p.trim() || "\u00A0"}
            </p>
          ))}
        </div>
      )
    }

    return (
      <div key={index} className="mb-8 last:mb-0">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4 mt-2">
          {heading}
        </h2>
        {body.split("\n").map((p, i) => {
          const trimmed = p.trim()
          if (!trimmed) return null
          if (trimmed.startsWith("- ")) {
            return (
              <li
                key={i}
                className="flex items-start gap-2 text-base leading-relaxed mb-2 ml-4"
              >
                <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>{trimmed.slice(2)}</span>
              </li>
            )
          }
          return (
            <p key={i} className="text-base leading-relaxed mb-4 last:mb-0">
              {trimmed}
            </p>
          )
        })}
      </div>
    )
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const relatedPosts = post.relatedPosts
    .map((id) => blogPosts.find((p) => p.id === id))
    .filter(Boolean)

  const shareUrl = `https://www.theurbanmango.com/blog/${post.slug}`
  const shareText = encodeURIComponent(post.title)

  return (
    <div className="min-h-screen">
      <section className="relative h-[65vh] min-h-[460px] flex items-center justify-center overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-white/10 text-white border-white/20 backdrop-blur-sm text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-white/70 text-sm">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>

          <div className="prose-custom max-w-none">
            {renderContent(post.content)}
          </div>

          <Separator className="my-12" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <Card className="w-full sm:w-auto border-none bg-muted/50 shadow-none">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={post.authorImage}
                    alt={post.author}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm">
                    {post.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Published on {formatDate(post.date)}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium mr-1">
                Share:
              </span>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2.5 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="Share on Twitter"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2.5 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="Share on Facebook"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2.5 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                aria-label="Share on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <>
              <Separator className="my-12" />
              <div>
                <h3 className="font-heading text-2xl font-bold mb-8">
                  Related Posts
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map(
                    (related) =>
                      related && (
                        <Link
                          key={related.id}
                          href={`/blog/${related.slug}`}
                          className="group block"
                        >
                          <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            <div className="relative h-48 overflow-hidden">
                              <Image
                                src={related.image}
                                alt={related.title}
                                fill
                                className="object-cover transition-all duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                            <CardContent className="p-5">
                              <p className="font-heading font-bold group-hover:text-primary transition-colors line-clamp-2">
                                {related.title}
                              </p>
                              <p className="text-xs text-muted-foreground mt-2">
                                {formatDate(related.date)} ·{" "}
                                {related.readingTime}
                              </p>
                            </CardContent>
                          </Card>
                        </Link>
                      )
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
