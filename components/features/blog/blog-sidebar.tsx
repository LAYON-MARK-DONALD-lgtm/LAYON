import Link from "next/link"
import { getAllCategories, getAllTags } from "@/lib/blog-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function BlogSidebar() {
  const categories = getAllCategories()
  const tags = getAllTags()

  return (
    <div className="space-y-6 sticky top-24">
      {/* Categories */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/blog/category/${category.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Archive Links */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Archive</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li>
              <Link
                href="/blog/archive/2024"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                2024
              </Link>
            </li>
            <li>
              <Link
                href="/blog/archive/2024/03"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                March 2024
              </Link>
            </li>
            <li>
              <Link
                href="/blog/archive/2024/02"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                February 2024
              </Link>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
