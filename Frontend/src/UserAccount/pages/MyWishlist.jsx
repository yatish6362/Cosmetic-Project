import React, { useEffect, useState } from 'react'
import axios from 'axios'
import UASidebar from '../components/UASidebar'

const MyWishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setLoading(true)
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/wishlist/get-all-items-from-wishlist`,
          {
            withCredentials: true,
          }
        )

        setWishlistItems(res.data?.wishlist?.products || [])
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load wishlist items.')
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [])

  const handleRemoveItem = async (productId) => {
    try {
      setLoading(true)
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/wishlist/delete-product-of-wishlist`,
        { productId },
        { withCredentials: true }
      )
      setWishlistItems((prevItems) => prevItems.filter((item) => item.product?._id !== productId))
    } catch (err) {
      setError(err.response?.data?.message || 'Could not remove wishlist item.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="row">
        <UASidebar />

        <div className="col-lg-9 my-5 shadow rounded-4 p-4">
          <div className=" rounded-4 p-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
              <div>
                <h2 className="mb-2" style={{ fontStyle: 'italic', fontWeight: 'bold' }}>
                  My Wishlist
                </h2>
                <p className="text-secondary mb-0">
                  Saved products you want to review later.
                </p>
              </div>
              <div className="text-md-end mt-3 mt-md-0">
                <span className="badge bg-primary fs-6 px-4 py-3">
                  {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            {!loading && !error && wishlistItems.length === 0 && (
              <div className="alert alert-light text-center py-4">
                No items in your wishlist yet.
              </div>
            )}

            <div className="row g-3">
              {wishlistItems.map((item, index) => {
                const product = item?.product || {}
                return (
                  <div className="col-12" key={product._id || index}>
                    <div className="card rounded-4 shadow-sm border-0">
                      <div className="row g-0 align-items-center">
                        <div className="col-lg-3">
                          <img
                            src={product.images?.[0] || 'https://via.placeholder.com/220'}
                            className="img-fluid rounded-start"
                            alt={product.productName || 'Wishlist product'}
                          />
                        </div>
                        <div className="col-lg-6">
                          <div className="card-body">
                            <h5 className="card-title mb-2">{product.productName}</h5>
                            <p className="text-secondary mb-2">
                              {product.category || 'Uncategorized'}
                            </p>
                            <p className="mb-1">
                              <strong>Size:</strong> {product.size || 'N/A'}
                            </p>
                           
                          </div>
                        </div>
                        <div className="col-lg-3">
                          <div className="card-body text-lg-end">
                            <p className="mb-1 text-decoration-line-through text-muted">
                              ₹{product.mrp || 0}
                            </p>
                            <h4 className="fw-bold text-success mb-3">
                              ₹{product.sellPrice || 0}
                            </h4>
                            <button
                              className="btn btn-outline-danger"
                              onClick={() => handleRemoveItem(product._id)}
                            >
                              <i className="bi bi-trash"></i> Remove
                            </button>

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyWishlist