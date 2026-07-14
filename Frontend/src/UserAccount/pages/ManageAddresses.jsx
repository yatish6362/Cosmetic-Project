import React, { useEffect, useState } from 'react'
import UASidebar from '../components/UASidebar'
import axios from 'axios'

const addressTypes = ['HOME', 'WORK']

const initialFormData = {
  name: '',
  phoneNo: '',
  pincode: '',
  address: '',
  city: '',
  state: '',
  addressType: 'HOME',
}

const ManageAddresses = () => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(initialFormData)
  const [addresses, setAddresses] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [openActionsId, setOpenActionsId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState(initialFormData)

  const fetchAddresses = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/ua/get-addresses`, {
        withCredentials: true,
      })
      setAddresses(res.data.addresses || [])
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Unable to load addresses.')
    }
  }

  useEffect(() => {
    fetchAddresses()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (
      !formData.name ||
      !formData.phoneNo ||
      !formData.pincode ||
      !formData.address ||
      !formData.city ||
      !formData.state
    ) {
      alert('Please fill all required fields')
      return
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/ua/create-address`,
        formData,
        { withCredentials: true }
      )

      alert(res.data.message)
      setFormData(initialFormData)
      setShowForm(false)
      await fetchAddresses()
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Unable to save address.')
    }
  }

  const handleDeleteAddress = async (id) => {
    const isConfirm=window.confirm('If you delete this address then your pending order will difficult to deliver')
    if(!isConfirm){
      return
    }
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/ua/delete-address/${id}`, {
        withCredentials: true,
      })
      await fetchAddresses()
      setOpenActionsId(null)
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Unable to delete address.')
    }
  }

  const handleEditClick = (address) => {
    setEditingId(address._id)
    setEditFormData({
      name: address.name,
      phoneNo: address.phoneNo,
      pincode: address.pincode,
      address: address.address,
      city: address.city,
      state: address.state,
      addressType: address.addressType || 'HOME',
    })
    setOpenActionsId(null)
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleUpdateAddress = async (e) => {
    e.preventDefault()

    if (
      !editFormData.name ||
      !editFormData.phoneNo ||
      !editFormData.pincode ||
      !editFormData.address ||
      !editFormData.city ||
      !editFormData.state
    ) {
      alert('Please fill all required fields')
      return
    }

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/ua/update-address/${editingId}`,
        editFormData,
        {
          withCredentials: true,
        }
      )

      await fetchAddresses()
      setEditingId(null)
      setOpenActionsId(null)
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Unable to update address.')
    }
  }

  const toggleActions = (id) => {
    setOpenActionsId((prev) => (prev === id ? null : id))
  }

  return (
    <div className='container'>
      <div className='row'>
        <UASidebar />
        <div className='col-lg-9 shadow my-5 p-5 rounded-4'>
          <div>
            <h5>Manage Addresses</h5>
          </div>

          <div
            className='border p-3 ps-5 my-3 d-flex align-items-center'
            role='button'
            onClick={() => setShowForm(true)}
          >
            <i className='bi bi-plus text-primary fs-4'></i>
            <h6 className='text-primary m-0'>ADD A NEW ADDRESS</h6>
          </div>

          {showForm && (
            <form className='border p-4 mb-4' onSubmit={handleSubmit}>
              <div className='row g-3'>
                <div className='col-md-6'>
                  <label className='form-label'>Full Name</label>
                  <input
                    type='text'
                    className='form-control'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label'>Phone Number</label>
                  <input
                    type='number'
                    className='form-control'
                    name='phoneNo'
                    value={formData.phoneNo}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label'>Pincode</label>
                  <input
                    type='number'
                    className='form-control'
                    name='pincode'
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label'>Address Type</label>
                  <select
                    className='form-select'
                    name='addressType'
                    value={formData.addressType}
                    onChange={handleChange}
                  >
                    {addressTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className='col-12'>
                  <label className='form-label'>Address</label>
                  <textarea
                    className='form-control'
                    rows='3'
                    name='address'
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label'>City</label>
                  <input
                    type='text'
                    className='form-control'
                    name='city'
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-md-6'>
                  <label className='form-label'>State</label>
                  <input
                    type='text'
                    className='form-control'
                    name='state'
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className='col-12 d-flex gap-2'>
                  <button type='submit' className='btn btn-primary'>
                    Save Address
                  </button>
                  <button
                    type='button'
                    className='btn btn-outline-secondary'
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          {errorMessage && (
            <div className='alert alert-danger'>{errorMessage}</div>
          )}

          {addresses.length > 0 ? (
            addresses.map((address, index) => (
              <div key={address._id || index} className='border py-2 px-3 my-3 position-relative'>
                <div className='d-flex justify-content-between align-items-start'>
                  <div>
                    <p
                      className='bg-light rounded px-3 py-2 fw-medium'
                      style={{ fontSize: '13px' }}
                    >
                      {address.addressType}
                    </p>
                  </div>
                  <div className='position-relative'>
                    <button
                      type='button'
                      className='btn btn-sm btn-light rounded-circle'
                      onClick={() => toggleActions(address._id)}
                    >
                      <i className='bi bi-three-dots-vertical'></i>
                    </button>
                    {openActionsId === address._id && (
                      <div
                        className='position-absolute bg-white border rounded shadow-sm'
                        style={{ top: '2.5rem', right: 0, minWidth: '140px', zIndex: 10 }}
                      >
                        <button
                          type='button'
                          className='btn border-bottom w-100 text-start'
                          onClick={() => handleEditClick(address)}
                        >
                          Edit
                        </button>
                        <button
                          type='button'
                          className='btn  w-100 text-start'
                          onClick={() => handleDeleteAddress(address._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {editingId === address._id ? (
                  <form className='mt-3' onSubmit={handleUpdateAddress}>
                    <div className='row g-3'>
                      <div className='col-md-6'>
                        <label className='form-label'>Full Name</label>
                        <input
                          type='text'
                          className='form-control'
                          name='name'
                          value={editFormData.name}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-md-6'>
                        <label className='form-label'>Phone Number</label>
                        <input
                          type='number'
                          className='form-control'
                          name='phoneNo'
                          value={editFormData.phoneNo}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-md-6'>
                        <label className='form-label'>Pincode</label>
                        <input
                          type='number'
                          className='form-control'
                          name='pincode'
                          value={editFormData.pincode}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-md-6'>
                        <label className='form-label'>Address Type</label>
                        <select
                          className='form-select'
                          name='addressType'
                          value={editFormData.addressType}
                          onChange={handleEditChange}
                        >
                          {addressTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className='col-12'>
                        <label className='form-label'>Address</label>
                        <textarea
                          className='form-control'
                          rows='3'
                          name='address'
                          value={editFormData.address}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-md-6'>
                        <label className='form-label'>City</label>
                        <input
                          type='text'
                          className='form-control'
                          name='city'
                          value={editFormData.city}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-md-6'>
                        <label className='form-label'>State</label>
                        <input
                          type='text'
                          className='form-control'
                          name='state'
                          value={editFormData.state}
                          onChange={handleEditChange}
                          required
                        />
                      </div>
                      <div className='col-12 d-flex gap-2 mt-2'>
                        <button type='submit' className='btn btn-success'>
                          Update
                        </button>
                        <button
                          type='button'
                          className='btn btn-outline-secondary'
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className='d-flex gap-3 px-3 mt-2'>
                      <p className='fw-semibold mb-0'>{address.name}</p>
                      <p className='fw-semibold mb-0'>{address.phoneNo}</p>
                    </div>

                    <div className='px-3 my-0 py-0'>
                      <p className='text-capitalize mb-2'>
                        {address.address}, {address.city}, {address.state}
                      </p>
                    </div>

                    <div className='px-3'>
                      <p className='fw-medium mb-0'>-{address.pincode}</p>
                    </div>
                  </>
                )}
              </div>
            ))
          ) : (
            <div className='alert alert-light text-center py-4'>
              No saved addresses found.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ManageAddresses