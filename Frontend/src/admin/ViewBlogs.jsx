import React, { useEffect, useState } from 'react'
import axios from "axios";
import $ from 'jquery'
import "datatables.net-bs5"
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css"
import {useEditor,EditorContent} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'



const ViewBlogs = () => {
    const [data, setdata] = useState([])

    const [newImage, setNewImage] = useState("");

    const [editProduct, setEditProduct] = useState({
  blogName: "",
  category: "",
  submitBy: "",
  description: "",
  image: ""
});

    const editor = useEditor({
  extensions: [StarterKit],
  content:editProduct.description || "",
  onUpdate: ({ editor }) => {
    setEditProduct((prev) => ({
      ...prev,
      description: editor.getHTML(),
    }));
  },
});

useEffect(() => {
  if (editor && editProduct.description) {
    editor.commands.setContent(editProduct.description);
  }
}, [editor, editProduct.description]);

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

function handleEdit(product) {
  setEditProduct(product);
}

function handleChange(e) {
  const { name, value } = e.target;

  setEditProduct((prev) => ({
    ...prev,
    [name]: value,
  }));
}

async function updateProduct() {
  try {
     const formData = new FormData();

    formData.append("blogName", editProduct.blogName);
    formData.append("category", editProduct.category);
    formData.append("submitBy", editProduct.submitBy);
    formData.append("description", editProduct.description);
    if (newImage) {
  formData.append("image", newImage);
}

    const res = await axios.put(
      `${import.meta.env.VITE_API_URL}/api/blog/updateBlog/${editProduct._id}`,
      formData
    );

    alert(res.data.message);

      window.location.reload();

  } catch (error) {
    console.log(error);
  }
}

  useEffect(()=>{
  if(data.length>0)
  {
    $("#stable").DataTable({
      destroy:true,
    })
  }
},[data])

async function deleteProduct(id){
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this blog?"
  );

  if (!confirmDelete) return;
  await axios.get(`${import.meta.env.VITE_API_URL}/api/blog/deleteBlog/${id}`)
  .then((res)=>{
    setdata(prev => prev.filter(item => item._id !== id));
    alert(res.data.message)
    window.location.reload()
  })
  .catch((error)=>{
    console.log(error);
    
  })
}

  return (
    <div className="container-fluid">
      
      {/* Main Content */}
      <div className="flex-grow-1">

        {/* Navbar */}
        <nav className="navbar navbar-expand navbar-light bg-light shadow-sm px-4">
          <div className="container-fluid">
            <span className="navbar-brand mb-0 h1">
              View Added Blogs
            </span>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">

          {/* Table */}
          <div className="card mt-5 shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">Added Blog Information</h4>

              <div className="table-responsive">
                <table className="table table-hover" id="stable">
                <thead>
                  <tr>
                    <th>Sr.no</th>
                    <th>BlogName</th>
                    <th>SubmitBy</th>
                    <th>Category</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {
                  data.length>0?
                  data.map((obj,index)=>(
                    <tr key={index}>
                    <td>{index+1}</td>
                    <td>{obj.blogName}</td>
                    <td>{obj.submitBy}</td>
                    <td>{obj.category}</td>
                    <td>{obj.image ? <img src={obj.image} alt="blog" className="mx-1" style={{width:"100px",height:"60px"}} /> : "No Images"}</td>
                    <td>
  <button
  className="btn btn-info btn-sm rounded-pill px-3 me-2 mb-1"
  onClick={() => handleEdit(obj)} data-bs-toggle="modal" data-bs-target="#updateModal"
>
  <i className="bi bi-pencil-square me-1"></i>
</button>

  <button
    className="btn btn-danger btn-sm rounded-pill px-3"
    onClick={() => deleteProduct(obj._id)}
  >
    <i className="bi bi-trash me-1"></i>
  </button>
                   </td>
                  </tr>
                  ))
                  :
                <tr>
        <td colSpan="6" className="text-center">
          No Data Available
        </td>
      </tr>
                }
                  
                </tbody>
              </table>
              </div>

            </div>
          </div>

        </div>
      </div>

      <div
  className="modal fade"
  id="updateModal"
  tabIndex="-1"
  aria-hidden="true"
>
  <div className="modal-dialog modal-lg">
    <div className="modal-content">

      <div className="modal-header">
        <h5 className="modal-title">Update Blog</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">
       <div className="row">
                         {/* Product Name */}
                         <div className="col-md-6 mb-3">
                           <label className="form-label">
                             Blog Name
                           </label>
                           <input
                             type="text"
                             className="form-control"
                             name="blogName"
                             value={editProduct.blogName}
                             onChange={handleChange}
                           />
                         </div>
       
                         {/* Category */}
                         <div className="col-md-6 mb-3">
                           <label className="form-label">
                             Category
                           </label>
                           <select
                             className="form-select"
                             name="category"
                             value={editProduct.category}
                             onChange={handleChange}
                           >
                             <option value="">
                               Select Category
                             </option>
                             <option value="HAIR & BODY">
                               HAIR & BODY
                             </option>
                             
                             <option value="HOW TO’s">
                              HOW TO’s
                             </option>
                             <option value=" MAKE UP">
                              MAKE UP
                             </option>
                             <option value=" SKIN CARE">
                               SKIN CARE
                             </option>
                             <option value="TIPS">
                               TIPS
                             </option>
                             <option value=" UNCATEGORIZED">
                              UNCATEGORIZED
                             </option>
                           </select>
                         </div>
       
                         
                         {/* Product Image */}

                         <div className="col-md-6 mb-3 d-flex flex-column">
                             <label className="form-label">Current Image</label>
                       {editProduct.image?
                       <img
        src={editProduct.image}
        alt="product"
        className="m-2 border rounded"
        style={{
          width: "200px",
          height: "80px",
          objectFit: "cover",
                           }}
                         />:
                          "No image"
                         }
                          </div>
          

                       <div className="col-md-6 mb-3">
  <label>Upload New Image</label>

  <input
    type="file"
    className="form-control mt-3"
    name='image'
    accept="image/*"
    onChange={(e) => setNewImage(e.target.files[0])}
  />
                       </div>
       
                         {/* Submit by */}
                         <div className="col-md-12 mb-3">
                           <label className="form-label">
                             Submit By
                           </label>
                           <input
                             type="text"
                             className="form-control"
                             name="submitBy"
                             value={editProduct.submitBy}
                             onChange={handleChange}
                             placeholder="Enter Your name"
                           />
                         </div>
       
                         {/* Description */}
                         <div className="col-12 mb-3">
                           <label className="form-label">
                             Description
                           </label>
       
                           <div style={{border:"1px solid #ccc",padding:"10px",borderRadius:"5px"}}>
                             <EditorContent editor={editor}/>
                           </div>
                         </div>
       
                         
                       </div>
      </div>

      <div className="modal-footer">
        <button
          type="button"
          className="btn btn-secondary"
          data-bs-dismiss="modal"
        >
          Close
        </button>

        <button
          type="button"
          className="btn btn-success"
          onClick={updateProduct}
        >
          Save Changes
        </button>
      </div>

    </div>
  </div>
</div>
    </div>
  )
}

export default ViewBlogs