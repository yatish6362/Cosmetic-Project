import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const Blog = () => {
    const navigate=useNavigate()
    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [data, setdata] = useState([])
    useEffect(()=>{
        async function fetchData() {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/blog/addBlog`)
      .then((res)=>{
        setdata(res.data.allBlogs)
      })
      .catch((err)=>{
        console.log(err);
      })
    }
    fetchData();
  },[])

  const filteredBlogs =
  selectedCategory === "ALL"
    ? data
    : data.filter(
        (blog) =>
          blog.category === selectedCategory
      );

      const categories = ["ALL", ...new Set(data.map(item => item.category))];
  return (
    <div className="container">
        <div className="row">
            <div className="col-lg-12">
                <h1 className='text-center py-5'>Blog</h1>
            </div>
        </div>
     
       <div className="row mx-3 my-5">
       <div className="col-lg-8">
             
             {filteredBlogs.length>0?
             filteredBlogs.map((item, index)=>(
<div key={index} className="row align-items-center py-4">
            <div className="col-lg-4">
                <img src={item.image} className='w-100 p-2' style={{height:"250px"}} alt="" />
            </div>
            <div className="col-lg-8">
                <h6 className='text-secondary py-1'>{item.category} | {new Date(item.createdAt).toDateString()} </h6>
                <h4>{item.blogName}</h4>
                <p className='text-secondary py-2'>Awkwardness gives me great comfort. I’ve never been cool, but I’ve felt <br />
                cool. I’ve been in the cool place, but I wasn’t really cool – I was trying to</p>
                <button className='rounded btn btn-success' onClick={()=>{navigate(`/blogdetail/${item._id}`)}}>Read More</button>
            </div>
        </div>
             )):"No data"}   


             
      </div>

      <div className="col-lg-4 ps-5">
        <h4>Search</h4>
        <div className='my-3 d-flex'><input type="text" placeholder='Enter your Keyword....' className='p-3 bg-light border border-0'/><i className="bi bi-search p-3 bg-light  "></i></div>
        <h4 className='mt-5'>Categories</h4>
<div className='text-secondary mt-4'>
 {categories.map((cat, index) => (
  <p
    key={index}
    style={{ cursor: "pointer" }}
    onClick={() => setSelectedCategory(cat)}
  >
    {cat}
  </p>
))}
</div>
        <h4 className='mt-5'>Recent Post</h4>
        {data.length>0?
        data.map((item, index)=>(
        <div key={index} className="row align-items-center">
            <div className="col-lg-6">
                <Link to={`/blogdetail/${item._id}`}>
                <img src={item.image} className='w-100 p-2' style={{height:"150px"}} alt="" />
                </Link>
            </div>
            <div className="col-lg-6">
                <p className='text-secondary py-1'>{new Date(item.createdAt).toDateString()} </p>
                <h6>{item.blogName}</h6>
            </div>
        </div>)):
        "No data"}

      </div>
       </div>
        
     
    </div>
  )
}

export default Blog