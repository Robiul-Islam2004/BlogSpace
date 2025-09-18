import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import DefauldBlogImage from '../assets/images/defaultBlog.jpg'

const FeaturedPosts = () => {

    const BASE_URL = 'https://dummyjson.com/';
    const [posts, setPosts] = useState([]);
    const [loading, setLoadind] = useState(true);
    
    useEffect(()=>{
      axios.get(`${BASE_URL}posts`)
        .then((res)=>{
          setPosts(res.data.posts)
          setLoadind(false)
        })
        .catch((err)=>{
          console.log(err)
          setLoadind(false)
        })
    }, [])

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Posts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our most popular and trending articles
          </p>
        </div>

        <div className="max-md:flex max-md:flex-nowrap max-md:gap-x-3 max-md:overflow-x-auto md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          { loading ? 
            <p>Loading.....</p> :
          posts.slice(0, 3).map((post) => (
            <div key={post.id}
              className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-border min-w-[260px] md:min-w-[auto] group:"
            >
              <div className="aspect-video overflow-hidden">
                <Link to={`blog/posts/${post.id}`}>
                  <img
                  src={post.image || DefauldBlogImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"/>
                </Link>
              </div>
            <div className="p-6">
                <div className="flex items-center mb-3">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                    </span>
                </div>
                <Link to={`blog/posts/${post.id}`}>
                  <h3 className="text-xl font-bold text-card-foreground mb-3 hover:text-primary transition-colors duration-200 hover:text-emerald-500">
                      {post.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground mb-4 line-clamp-3">{post.body}</p>
                <Link 
                to={`/blog/posts/${post.id}`}
                className="bg-accent text-accent-foreground rounded-lg font-medium transition-all duration-300 text-center hover:text-emerald-500 m-auto inline-block"
              >Read More</Link>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedPosts