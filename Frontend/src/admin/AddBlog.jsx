import React, { useState, useRef } from "react";
import {useEditor,EditorContent} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import axios from 'axios'

const AddBlog = () => {
    const [product, setProduct] = useState({
      blogName: "",
      category: "",
      submitBy: "",
      image: "",
      description: "",
    });
    
    const fileInputRef = useRef(null);
    
    const editor = useEditor({
      extensions: [StarterKit],
      content: "",
      onUpdate: ({ editor }) => {
        setProduct((prev) => ({
          ...prev,
          description: editor.getHTML(),
        }));
      },
    });
    
      const handleChange = (e) => {
        setProduct({
          ...product,
          [e.target.name]: e.target.value,
        });
      };
    
      const handleImageChange = (e) => {

      setProduct({
        ...product,
        image: e.target.files[0],
      });
    };
    
      const handleSubmit = async (e) => {
      e.preventDefault();
      
    
      const formData = new FormData();
    
      formData.append("blogName", product.blogName);
      formData.append("category", product.category);
      formData.append("submitBy", product.submitBy);
      formData.append("description", product.description);
      formData.append("image",product.image);

    
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/blog/addBlog`,
          formData
        );
    
        console.log(res.data.message);
    
        // Reset form state
        setProduct({
      blogName: "",
      category: "",
      submitBy: "",
      image: "",
      description: "",
    });
    
        // Clear TipTap editor
        editor?.commands.setContent("");
    
        // Clear file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
    
        alert("Blog Added Successfully");
      } catch (err) {
        console.log(err);
        alert("Failed to add Blog");
      }
    };
  return (
     <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg border-0">
            <div className="card-header bg-dark text-white text-center py-3">
              <h3 className="mb-0">Add New Blog</h3>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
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
                      value={product.blogName}
                      onChange={handleChange}
                      placeholder="Enter blog name"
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
                      value={product.category}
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
                   <div className="col-md-6 mb-3">
                  <label className="form-label">Product Image (Only 1 Image Allowed)</label>
                  <input
                   ref={fileInputRef}
                  type="file"
                  className="form-control"
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  />
                  </div>

                  {/* Submit by */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Submit By
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="submitBy"
                      value={product.submitBy}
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

                  {/* Submit Button */}
                  <div className="col-12 text-center">
                    <button
                      type="submit"
                      className="btn btn-success px-5"
                    >
                      Add Blog
                    </button>
                  </div>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default AddBlog