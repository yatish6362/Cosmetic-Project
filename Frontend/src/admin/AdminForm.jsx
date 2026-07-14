import React, { useState, useRef } from "react";
import {useEditor,EditorContent} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import axios from 'axios'

const AdminForm = () => {
 const [product, setProduct] = useState({
  productName: "",
  mrp: "",
  sellPrice: "",
  size:"",
  skinType: "",
  category: "",
  quantity: "",
  tags:[],
  images: [],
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
  const files = Array.from(e.target.files);

  if (files.length > 3) {
    alert("You can upload maximum 3 images");
    return;
  }

  setProduct({
    ...product,
    images: files,
  });
};

const handleTagChange = (e) => {
  const { value, checked } = e.target;

  setProduct((prev) => ({
    ...prev,
    tags: checked
      ? [...prev.tags, value]
      : prev.tags.filter((tag) => tag !== value),
  }));
};

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("productName", product.productName);
  formData.append("mrp", product.mrp);
  formData.append("sellPrice", product.sellPrice);
  formData.append("size", product.size);
  formData.append("skinType", product.skinType);
  formData.append("category", product.category);
  formData.append("quantity", product.quantity);
  formData.append("description", product.description);
 formData.append("tags", JSON.stringify(product.tags));

  product.images.forEach((image) => {
    formData.append("images", image);
  });

  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/product/addProduct`,
      formData
    );

    console.log(res.data.message);

    // Reset form state
    setProduct({
      productName: "",
      mrp: "",
      sellPrice: "",
      size: "",
      skinType: "",
      category: "",
      quantity: "",
      tags:[],
      images: [],
      description: "",
    });

    // Clear TipTap editor
    editor?.commands.setContent("");

    // Clear file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    alert("Product Added Successfully");
  } catch (err) {
    console.log(err);
    alert("Failed to add product");
  }
};

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg border-0">
            <div className="card-header bg-dark text-white text-center py-3">
              <h3 className="mb-0">Add New Product</h3>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  {/* Product Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Product Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="productName"
                      value={product.productName}
                      onChange={handleChange}
                      placeholder="Enter product name"
                    />
                  </div>

                  {/* MRP */}
                  <div className="col-md-3 mb-3">
                    <label className="form-label">MRP</label>
                    <input
                      type="number"
                      className="form-control"
                      name="mrp"
                      value={product.mrp}
                      onChange={handleChange}
                      placeholder="₹"
                    />
                  </div>

                  {/* Selling Price */}
                  <div className="col-md-3 mb-3">
                    <label className="form-label">
                      Selling Price
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="sellPrice"
                      value={product.sellPrice}
                      onChange={handleChange}
                      placeholder="₹"
                    />
                  </div>

                   {/* Product Name */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Size
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="size"
                      value={product.size}
                      onChange={handleChange}
                      placeholder="Enter size 30ml,60ml,50gm,100gm"
                    />
                  </div>

                  {/* Skin Type */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Skin Type
                    </label>
                    <select
                      className="form-select"
                      name="skinType"
                      value={product.skinType}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select Skin Type
                      </option>
                      <option value="All Skin types">All Skin Types</option>
                      <option value="Dry">Dry</option>
                      <option value="Oily">Oily</option>
                      <option value="Combination">
                        Combination
                      </option>
                      <option value="Sensitive">
                        Sensitive
                      </option>
                      <option value="Normal">Normal</option>
                    </select>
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
                      <option value="Face Care">
                        Face Care
                      </option>
                      <option value="Hair Care">Hair Care</option>
                      <option value="Body Care">
                        Body Care
                      </option>
                      <option value="Foot Care">
                        Foot Care
                      </option>
                      <option value="Nail Care">
                        Nail Care
                      </option>
                    </select>
                  </div>

                  {/* Quantity */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Available Quantity
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      name="quantity"
                      value={product.quantity}
                      onChange={handleChange}
                      placeholder="Enter quantity"
                    />
                  </div>

                  {/* tags */}
                  <div className="col-md-6 mb-3">
  <label className="form-label">Product Tags</label>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="featured"
      onChange={handleTagChange}
    />
    <label className="form-check-label">Featured</label>
  </div>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="sale"
      onChange={handleTagChange}
    />
    <label className="form-check-label">Sale</label>
  </div>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="discounted"
      onChange={handleTagChange}
    />
    <label className="form-check-label">Discounted</label>
  </div>
                      </div>

                  {/* Product Image */}
                   <div className="col-md-6 mb-3">
                  <label className="form-label">Product Image (Max 3 Images Allowed)</label>
                  <input
                   ref={fileInputRef}
                  type="file"
                  className="form-control"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  />
                  </div>

                  {/* Description */}
                  <div className="col-12 mb-3">
                    <label className="form-label">
                      Description
                    </label>
                    {/* <textarea
                      className="form-control"
                      rows="4"
                      name="description"
                      value={product.description}
                      onChange={handleChange}
                      placeholder="Enter product description..."
                    ></textarea> */}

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
                      Add Product
                    </button>
                  </div>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminForm;