import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { BlogList } from "@/components/features/blog/blog-list"
import { BlogSidebar } from "@/components/features/blog/blog-sidebar"
import { blogPosts } from "@/lib/blog-data"

export const metadata = {
  title: "Blog | Portfolio",
  description: "Read my latest articles on web development, design, and technology.",
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Blog
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Thoughts on web development, design, and technology. 
              I write about my experiences and learnings as a developer.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-3">
              <BlogList posts={blogPosts} />
            </div>
            <aside className="lg:col-span-1">
              <BlogSidebar />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
