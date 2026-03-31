import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { BlogList } from "@/components/features/blog/blog-list"
import { Button } from "@/components/ui/button"
import { getBlogPostsByCategory, getAllCategories } from "@/lib/blog-data"

interface CategoryPageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateStaticParams() {
  const categories = getAllCategories()
  return categories.map((category) => ({
    slug: [category.toLowerCase()],
  }))
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = slug[0]
  
  return {
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} | Blog | Portfolio`,
    description: `Browse all blog posts in the ${category} category.`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  
  // This is a catch-all route that handles multiple segments
  // For example: /blog/category/development or /blog/category/development/react
  const category = slug[0]
  const subcategories = slug.slice(1)
  
  const posts = getBlogPostsByCategory(category)

  if (posts.length === 0) {
    notFound()
  }

  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1)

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
            <p className="text-sm font-medium text-muted-foreground mb-2">Category</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              {categoryTitle}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {posts.length} {posts.length === 1 ? "post" : "posts"} in this category
              {subcategories.length > 0 && (
                <span className="block text-sm mt-2">
                  Subcategory path: {subcategories.join(" / ")}
                </span>
              )}
            </p>
          </div>

          {/* Posts */}
          <div className="max-w-3xl">
            <BlogList posts={posts} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
