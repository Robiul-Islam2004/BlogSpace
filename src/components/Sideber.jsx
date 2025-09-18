const Sidebar = () => {
  const categories = [
    { name: "Technology", count: 24 },
    { name: "Design", count: 18 },
    { name: "Programming", count: 32 },
    { name: "UX/UI", count: 15 },
    { name: "Web Development", count: 28 },
    { name: "Mobile", count: 12 },
  ]

  const popularPosts = [
    {
      id: 1,
      title: "10 Essential VS Code Extensions",
      date: "March 10, 2024",
    },
    {
      id: 2,
      title: "Understanding JavaScript Closures",
      date: "March 8, 2024",
    },
    {
      id: 3,
      title: "Modern CSS Techniques",
      date: "March 5, 2024",
    },
    {
      id: 4,
      title: "React Best Practices 2024",
      date: "March 3, 2024",
    },
  ]

  const socialLinks = [
    { name: "Twitter", icon: "🐦", href: "#" },
    { name: "LinkedIn", icon: "💼", href: "#" },
    { name: "GitHub", icon: "🐙", href: "#" },
    { name: "Instagram", icon: "📷", href: "#" },
  ]

  return (
    <aside className="bg-card p-6 rounded-lg border border-border">
      {/* Categories */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Categories</h3>
        <ul className="space-y-2">
          {categories.map((category) => (
            <li key={category.name}>
              <a
                href="#"
                className="flex justify-between items-center text-muted-foreground hover:text-primary transition-colors duration-200 py-1"
              >
                <span>{category.name}</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">{category.count}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Posts */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Popular Posts</h3>
        <ul className="space-y-3">
          {popularPosts.map((post) => (
            <li key={post.id}>
              <a href="#" className="block group">
                <h4 className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors duration-200 mb-1">
                  {post.title}
                </h4>
                <p className="text-xs text-muted-foreground">{post.date}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter Signup */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Newsletter</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Subscribe to get our latest articles delivered to your inbox.
        </p>
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 bg-input border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="w-full bg-primary text-primary-foreground py-2 rounded text-sm font-medium hover:bg-primary/90 transition-colors duration-200">
            Subscribe
          </button>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Follow Us</h3>
        <div className="flex space-x-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="w-10 h-10 bg-muted hover:bg-accent hover:text-accent-foreground rounded-lg flex items-center justify-center transition-colors duration-200"
              title={social.name}
            >
              <span className="text-lg">{social.icon}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
