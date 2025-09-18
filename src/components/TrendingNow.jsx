import { useParams } from 'react-router-dom'
import DefaultBlogImage from '../assets/images/defaultBlog.jpg'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

const TrendingPosts = ({ category }) => {
  const {id} = useParams();
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState()

  useEffect(()=>{
    axios.get('https://dummyjson.com/posts')
    .then((res)=>{
      setPosts(res.data.posts)
      setLoading(false)
    })
    .catch((err)=>{
      setPosts(err)
      console.log(` This is Error ${err}`)
      setLoading(false)
    })
  })

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Trending Now</h2>
          <p className="text-muted-foreground text-lg">Most popular articles this week</p>
        </div>

        <div className="max-md:flex max-md:flex-nowrap max-md:gap-x-3 max-md:overflow-x-auto md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-3">
          {
            loading ? <span className='loading'></span> : 
            posts ? posts.slice(0,4).map((post)=>(
              <div
                  key={post.id}
                  className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up min-w-[260px] md:min-w-[auto]"
                >
                  <div className="relative overflow-hidden">
                    <Link to={`blog/posts/${post.id}`}>
                      <img
                        src={post.image || DefaultBlogImage}
                        alt={post.title}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </Link>
                  </div>

                  <div className="p-3">
                    {post.category ? 
                      <span className="capitalize px-2 py-1 rounded font-medium bg-[#164e63] text-white">
                        {post.category}
                      </span> : ''
                    }
                    <Link to={`blog/posts/${post.id}`} className='hover:text-emerald-500 transition duration-300'>
                      <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <Link
                      className="mt-4 w-full bg-accent text-accent-foreground rounded-lg font-medium transition-all duration-300 text-center hover:text-emerald-500 m-auto inline-block"
                      to={`/blog/posts/${post.id}`}
                    >
                      Read More
                    </Link>
                  </div>
                </div>
            )) : 
            <p>No Post Found</p>
          }

        </div>
      </div>
    </section>
  )
}

export default TrendingPosts
