import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const BlogDetail = () => {
    const { id } = useParams();
  const [blog, setblog] = useState({});

  useEffect(() => {
    async function getData(){
       await axios
      .get(`${import.meta.env.VITE_API_URL}/api/blog/blog/${id}`)
      .then((res) => {
        setblog(res.data.blog);
      })
      .catch((err) => {
        console.log(err);
      });
    }
    getData()
  }, [id]);

  return (
    <>
    {blog?
    <>
    <div className="row">
        <div className="col-lg-12 text-center mt-3">
            <button className='bg-light border border-0 rounded p-2 mt-5'>{blog.category}</button>
        </div>
        <div className="col-lg-12">
            <h1 className='text-center pt-2'>{blog.blogName}</h1>
        </div>
        <div className="col-lg-12">
            <p className='text-center text-secondary'>By <b className='text-black fw-semibold'>{blog.submitBy}</b> | {new Date(blog.createdAt).toDateString()} | 0 comments</p>
        </div>
    </div>
    <div className="row">
        <div className="col-lg-12 text-center">
            <img src={blog.image} alt="" className='img-fluid p-5'/>
        </div>
    </div>
    <div className="container justify-content-center d-flex">
       <p className="p-5 mx-5" dangerouslySetInnerHTML={{__html:blog.description}}  ></p>
    </div>
    </>:<h1>Loading....</h1>}
    </>
  )
}

export default BlogDetail