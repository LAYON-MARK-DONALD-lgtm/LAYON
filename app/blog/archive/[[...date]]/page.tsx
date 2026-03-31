import Link from "next/link"
import { ArrowLeft, Calendar } from "lucide-react"
import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { BlogList } from "@/components/features/blog/blog-list"
import { Button } from "@/components/ui/button"
import { getBlogPostsByDate, blogPosts } from "@/lib/blog-data"

interface ArchivePageProps {
  params: Promise<{
    date?: string[]
  }>
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

function getDateTitle(year?: string, month?: string, day?: string): string {
  if (!year) return "All Posts"
  if (!month) return year
  if (!day) return `${monthNames[parseInt(month) - 1]} ${year}`
  return `${monthNames[parseInt(month) - 1]} ${day}, ${year}`
}

export async function generateStaticParams() {
  // Generate params for various date combinations
  const params: { date?: string[] }[] = [
    { date: undefined }, // Root archive page
    { date: ["2024"] },
    { date: ["2024", "03"] },
    { date: ["2024", "02"] },
  ]
  
  return params
}

export async function generateMetadata({ params }: ArchivePageProps) {
  const { date } = await params
  const [year, month, day] = date || []
  const title = getDateTitle(year, month, day)
  
  return {
    title: `Archive: ${title} | Blog | Portfolio`,
    description: `Browse blog posts from ${title}.`,
  }
}

export default async function ArchivePage({ params }: ArchivePageProps) {
  const { date } = await params
  
  // Optional catch-all - this handles:
  // /blog/archive (no date)
  // /blog/archive/2024 (year only)
  // /blog/archive/2024/03 (year and month)
  // /blog/archive/2024/03/15 (year, month, and day)
  const [year, month, day] = date || []
  
  const posts = date 
    ? getBlogPostsByDate(year, month, day)
    : blogPosts // Show all posts if no date filter

  const dateTitle = getDateTitle(year, month, day)

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-8 -ml-4">
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Link>
          </Button>

          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-2">
              <Calendar className="h-4 w-4" />
              Archive
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              {dateTitle}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {posts.length} {posts.length === 1 ? "post" : "posts"} found
            </p>

            {/* Date Navigation */}
            {year && (
              <div className="flex flex-wrap gap-2 mt-6">
                <Link
                  href="/blog/archive"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  All
                </Link>
                <span className="text-muted-foreground">/</span>
                <Link
                  href={`/blog/archive/${year}`}
                  className={`text-sm transition-colors ${
                    !month ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {year}
                </Link>
                {month && (
                  <>
                    <span className="text-muted-foreground">/</span>
                    <Link
                      href={`/blog/archive/${year}/${month}`}
                      className={`text-sm transition-colors ${
                        !day ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {monthNames[parseInt(month) - 1]}
                    </Link>
                  </>
                )}
                {day && (
                  <>
                    <span className="text-muted-foreground">/</span>
                    <span className="text-sm text-foreground font-medium">{day}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Posts */}
          <div className="max-w-3xl">
            {posts.length > 0 ? (
              <BlogList posts={posts} />
            ) : (
              <div className="text-center py-12 bg-secondary/30 rounded-lg">
                <p className="text-muted-foreground">No posts found for this date range.</p>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="/blog/archive">View All Posts</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
