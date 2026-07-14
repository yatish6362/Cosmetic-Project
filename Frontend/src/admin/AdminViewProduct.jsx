import React, { useEffect, useState } from 'react'
import axios from "axios";
import $ from 'jquery'
import "datatables.net-bs5"
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css"
import {useEditor,EditorContent} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'



const AdminViewProduct = () => {
    const [data, setdata] = useState([])

    const [newImages, setNewImages] = useState([]);

    const [editProduct, setEditProduct] = useState({});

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

const handleTagChange = (e) => {
  const { value, checked } = e.target;

  setEditProduct((prev) => ({
    ...prev,
    tags: checked
      ? [...(prev.tags || []), value]
      : prev.tags.filter((tag) => tag !== value),
  }));
};

async function updateProduct() {
  try {
     const formData = new FormData();

    formData.append("productName", editProduct.productName);
    formData.append("mrp", editProduct.mrp);
    formData.append("sellPrice", editProduct.sellPrice);
    formData.append("size", editProduct.size);
    formData.append("skinType", editProduct.skinType);
    formData.append("category", editProduct.category);
    formData.append("quantity", editProduct.quantity);
    formData.append("description", editProduct.description);
    formData.append( "tags", JSON.stringify(editProduct.tags || []));

    newImages.forEach((img) => {
      formData.append("images", img);
    });

    const res = await axios.put(
      `${import.meta.env.VITE_API_URL}/api/product/updateproduct/${editProduct._id}`,
      formData,{withCredentials:true}
    );

    alert(res.data.message);

      window.location.reload();

  } catch (error) {
    console.log(error);
  }
}


      useEffect(()=>{
        async function fetchData() {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/product/viewProducts`)
      .then((res)=>{
        setdata(res.data.totalProducts)
      })
      .catch((err)=>{
        console.log(err);
      })
    }
    fetchData();
  },[])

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
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;
  await axios.get(`${import.meta.env.VITE_API_URL}/api/product/deleteproduct/${id}`,{withCredentials:true})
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
              View Added Products
            </span>
          </div>
        </nav>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">

          {/* Table */}
          <div className="card mt-5 shadow border-0">
            <div className="card-body">
              <h4 className="mb-4">Added Product Information</h4>

              <div className="table-responsive">
                <table className="table table-hover" id="stable">
                <thead>
                  <tr>
                    <th>Sr.no</th>
                    <th>ProductName</th>
                    <th>Mrp</th>
                    <th>SellPrice</th>
                    <th>Size</th>
                    <th>SkinType</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Images</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {
                  data.length>0?
                  data.map((obj,index)=>(
                    <tr key={index}>
                    <td>{index+1}</td>
                    <td>{obj.productName}</td>
                    <td>{obj.mrp}</td>
                    <td>{obj.sellPrice}</td>
                    <td>{obj.size}</td>
                    <td>{obj.skinType}</td>
                    <td>{obj.category}</td>
                    <td>{obj.quantity}</td>
                    <td>
                      <div className='d-flex'>{obj.images && obj.images.length > 0 ? obj.images.map((img, i) => (<img key={i} src={img} alt="Product" className="mx-1" style={{width:"50px",height:"60px"}} />)) : "No Images"}
                      </div>
                      </td>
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
        <td colSpan="10" className="text-center">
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
        <h5 className="modal-title">Update Product</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">
        <div className="row">

          <div className="col-md-6 mb-3">
            <label>Product Name</label>
            <input
              type="text"
              className="form-control"
              name="productName"
              value={editProduct.productName || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>MRP</label>
            <input
              type="number"
              className="form-control"
              name="mrp"
              value={editProduct.mrp || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Sell Price</label>
            <input
              type="number"
              className="form-control"
              name="sellPrice"
              value={editProduct.sellPrice || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Size</label>
            <input
              type="text"
              className="form-control"
              name="size"
              value={editProduct.size || ""}
              onChange={handleChange}
            />
          </div>

          {/* Skin Type */}
                  <div className="col-md-6 mb-3">
                    <label>
                      Skin Type
                    </label>
                    <select
                      className="form-select"
                      name="skinType"
                      value={editProduct.skinType}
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
                    <label>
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

                  <div className="col-md-6 mb-3">
  <label className="form-label">Product Tags</label>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="featured"
      checked={editProduct.tags?.includes("featured")}
      onChange={handleTagChange}
    />
    <label className="form-check-label">
      Featured
    </label>
  </div>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="sale"
      checked={editProduct.tags?.includes("sale")}
      onChange={handleTagChange}
    />
    <label className="form-check-label">
      Sale
    </label>
  </div>

  <div className="form-check">
    <input
      type="checkbox"
      className="form-check-input"
      value="discounted"
      checked={editProduct.tags?.includes("discounted")}
      onChange={handleTagChange}
    />
    <label className="form-check-label">
      Discounted
    </label>
  </div>
</div>

          <div className="col-md-6 mb-3">
            <label>Quantity</label>
            <input
              type="number"
              className="form-control"
              name="quantity"
              value={editProduct.quantity || ""}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
  <label>Current Images</label>

  <div className="d-flex flex-wrap">
    {editProduct.images?.map((img, index) => (
      <img
        key={index}
        src={img}
        alt="product"
        className="m-2 border rounded"
        style={{
          width: "80px",
          height: "80px",
          objectFit: "cover",
        }}
      />
    ))}
  </div>
          </div>

          <div className="col-md-6 mb-3">
  <label>Upload New Images</label>

  <input
    type="file"
    className="form-control mt-3"
    multiple
    accept="image/*"
    onChange={(e) => setNewImages([...e.target.files])}
  />
</div>

<div className="col-12 mb-3">
            <label>Description</label>
            {/* <input
              type="text"
              className="form-control"
              name="description"
              value={editProduct.description || ""}
              onChange={handleChange}
            /> */}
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

export default AdminViewProduct