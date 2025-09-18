import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"
import DefaultBlogImage from '../assets/images/defaultBlog.jpg'

const RecentPosts = () => {
  const {id} = useParams()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    axios.get('https://dummyjson.com/posts')
      .then((res)=>{
      setPosts(res.data.posts)
      setLoading(false)
    })
    .catch((err)=>{
      console.log(`This is Error${err}`)
    })
  })

  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Recent Posts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay up to date with our latest articles and insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            loading ? <span className="loading"></span> :
            posts.slice(0,3).map((post) => (
            <div
              key={post.id}
              className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-border group"
            >
              <div className="aspect-video overflow-hidden">
                <Link to={`blog/posts/${post.id}`}>
                  <img
                  src={post.image || DefaultBlogImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                </Link>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                    {post.category}
                  </span>
                </div>
                <Link to={`blog/posts/${post.id}`}>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2 hover:text-emerald-500">
                    {post.title}
                    </h3>
                </Link>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to={'blog'} className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-200">
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  )
}

export default RecentPosts