import Image from "next/image"
import Link from "next/link"
import { Calendar, Tag, ArrowRight } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { BlogPost } from "@/lib/blog-data"

interface BlogListProps {
  posts: BlogPost[]
}

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No posts found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Card key={post.slug} className="bg-card border-border group hover:shadow-lg transition-shadow overflow-hidden">
          <Link href={`/blog/${post.slug}`} className="block relative h-48 overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <Link 
                href={`/blog/category/${post.category.toLowerCase()}`}
                className="hover:text-foreground transition-colors"
              >
                {post.category}
              </Link>
            </div>
            
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                {post.title}
              </h2>
            </Link>
            
            <p className="text-muted-foreground leading-relaxed mb-4">
              {post.excerpt}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
          
          <CardFooter>
            <Link 
              href={`/blog/${post.slug}`}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors flex items-center gap-1"
            >
              Read More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
