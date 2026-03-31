export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  category: string
  tags: string[]
  author: string
  image: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt: "Learn the fundamentals of Next.js and build your first application with this comprehensive guide.",
    image: "/images/blog/nextjs.jpg",
    content: `
      <p>Next.js is a powerful React framework that enables you to build full-stack web applications. It provides features like server-side rendering, static site generation, and API routes out of the box.</p>
      
      <h2>Why Choose Next.js?</h2>
      <p>Next.js simplifies the development process by providing a robust set of tools and conventions. With features like automatic code splitting, optimized images, and built-in CSS support, you can focus on building your application rather than configuring your build tools.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>Server-side rendering (SSR)</li>
        <li>Static site generation (SSG)</li>
        <li>API routes</li>
        <li>File-based routing</li>
        <li>Built-in CSS and Sass support</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>To create a new Next.js application, run the following command:</p>
      <pre><code>npx create-next-app@latest my-app</code></pre>
      <p>This will set up a new Next.js project with all the necessary configurations.</p>
    `,
    date: "2024-03-15",
    category: "Development",
    tags: ["Next.js", "React", "JavaScript"],
    author: "Mark Donald Layon",
  },
  {
    slug: "mastering-tailwind-css",
    title: "Mastering Tailwind CSS",
    excerpt: "Discover how to create beautiful, responsive designs efficiently with Tailwind CSS utility classes.",
    image: "/images/blog/tailwind.jpg",
    content: `
      <p>Tailwind CSS is a utility-first CSS framework that allows you to build custom designs without leaving your HTML. Instead of writing custom CSS, you compose your designs using pre-built utility classes.</p>
      
      <h2>The Utility-First Approach</h2>
      <p>Traditional CSS frameworks give you pre-designed components that you then customize. Tailwind takes a different approach by providing low-level utility classes that you combine to create unique designs.</p>
      
      <h2>Benefits of Tailwind CSS</h2>
      <ul>
        <li>Rapid prototyping</li>
        <li>Consistent design system</li>
        <li>No context switching between files</li>
        <li>Smaller production builds with PurgeCSS</li>
      </ul>
      
      <h2>Example Usage</h2>
      <p>Here's how you might style a button with Tailwind:</p>
      <pre><code>&lt;button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"&gt;
  Click me
&lt;/button&gt;</code></pre>
    `,
    date: "2024-03-10",
    category: "Design",
    tags: ["CSS", "Tailwind", "Frontend"],
    author: "Mark Donald Layon",
  },
  {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices",
    excerpt: "Write better, more maintainable code with these TypeScript best practices and patterns.",
    image: "/images/blog/typescript.jpg",
    content: `
      <p>TypeScript adds static type checking to JavaScript, helping you catch errors early in the development process. Here are some best practices to follow when working with TypeScript.</p>
      
      <h2>Use Strict Mode</h2>
      <p>Enable strict mode in your tsconfig.json to get the most out of TypeScript's type checking capabilities.</p>
      
      <h2>Avoid 'any' Type</h2>
      <p>The 'any' type defeats the purpose of TypeScript. Use 'unknown' instead when dealing with unknown types, and narrow down the type using type guards.</p>
      
      <h2>Leverage Type Inference</h2>
      <p>TypeScript is smart enough to infer types in many cases. You don't always need to explicitly annotate every variable.</p>
      
      <h2>Use Interfaces for Object Shapes</h2>
      <p>Interfaces are great for defining the shape of objects and can be extended easily.</p>
    `,
    date: "2024-03-05",
    category: "Development",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    author: "Mark Donald Layon",
  },
  {
    slug: "react-hooks-deep-dive",
    title: "React Hooks Deep Dive",
    excerpt: "Understanding React hooks and how to use them effectively in your applications.",
    image: "/images/blog/react-hooks.jpg",
    content: `
      <p>React Hooks revolutionized how we write React components. They allow you to use state and other React features without writing a class.</p>
      
      <h2>useState Hook</h2>
      <p>The useState hook lets you add state to functional components. It returns a stateful value and a function to update it.</p>
      
      <h2>useEffect Hook</h2>
      <p>useEffect lets you perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.</p>
      
      <h2>Custom Hooks</h2>
      <p>You can create your own hooks to reuse stateful logic between components. Custom hooks are a powerful way to abstract complex logic.</p>
    `,
    date: "2024-02-28",
    category: "Development",
    tags: ["React", "Hooks", "JavaScript"],
    author: "Mark Donald Layon",
  },
  {
    slug: "web-performance-optimization",
    title: "Web Performance Optimization",
    excerpt: "Learn techniques to make your websites faster and improve user experience.",
    image: "/images/blog/performance.jpg",
    content: `
      <p>Web performance is crucial for user experience and SEO. A fast website leads to better engagement and conversion rates.</p>
      
      <h2>Image Optimization</h2>
      <p>Use modern image formats like WebP and AVIF. Implement lazy loading and responsive images to reduce initial load time.</p>
      
      <h2>Code Splitting</h2>
      <p>Split your JavaScript bundles to load only what's needed. This reduces the initial bundle size and improves time-to-interactive.</p>
      
      <h2>Caching Strategies</h2>
      <p>Implement effective caching using service workers and HTTP cache headers to reduce server requests.</p>
    `,
    date: "2024-02-20",
    category: "Performance",
    tags: ["Performance", "Web", "Optimization"],
    author: "Mark Donald Layon",
  },
  {
    slug: "introduction-to-git",
    title: "Introduction to Git",
    excerpt: "Master version control with Git and learn essential commands for everyday development.",
    image: "/images/blog/git.jpg",
    content: `
      <p>Git is a distributed version control system that tracks changes in your code. It's an essential tool for modern software development.</p>
      
      <h2>Basic Commands</h2>
      <ul>
        <li>git init - Initialize a new repository</li>
        <li>git add - Stage changes</li>
        <li>git commit - Save changes</li>
        <li>git push - Upload changes to remote</li>
        <li>git pull - Download changes from remote</li>
      </ul>
      
      <h2>Branching</h2>
      <p>Branches allow you to work on different features simultaneously without affecting the main codebase.</p>
    `,
    date: "2024-02-15",
    category: "Tools",
    tags: ["Git", "Version Control", "Tools"],
    author: "Mark Donald Layon",
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  )
}

export function getBlogPostsByDate(year?: string, month?: string, day?: string): BlogPost[] {
  return blogPosts.filter((post) => {
    const postDate = new Date(post.date)
    
    if (year && postDate.getFullYear() !== parseInt(year)) {
      return false
    }
    
    if (month && (postDate.getMonth() + 1) !== parseInt(month)) {
      return false
    }
    
    if (day && postDate.getDate() !== parseInt(day)) {
      return false
    }
    
    return true
  })
}

export function getAllCategories(): string[] {
  const categories = blogPosts.map((post) => post.category)
  return [...new Set(categories)]
}

export function getAllTags(): string[] {
  const tags = blogPosts.flatMap((post) => post.tags)
  return [...new Set(tags)]
}
