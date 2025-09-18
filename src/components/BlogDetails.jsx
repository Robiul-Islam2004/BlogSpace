import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../assets/css/loadin.css'
import DefaultBlogImage from  '../assets/images/defaultBlog.jpg'

function BlogDetails() {
  const BASE_URL = 'https://dummyjson.com/';
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${BASE_URL}posts/${id}`)
      .then(res => {
        setPost(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  return (
    <>
      <Header/>
      <div className="container py-7 lg:py-12 xl:py-20">
        {loading ? <div className="loader"></div> :
         <div>
          <img src={post.image || DefaultBlogImage} alt={post.title} className="aspect-video object-cover"/>
          <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold font-JosefinSans my-3 lg:my-5">{post.title}</h1>
          <p>{post.body}</p>
         </div>
        }
      </div>
      <Footer/>
    </>
  );
}

export default BlogDetails;
