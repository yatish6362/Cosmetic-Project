import { createContext, useState } from "react";
import axios from "axios";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Get all wishlist items
  const getWishlistItems = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/wishlist/get-all-items-from-wishlist`,
        {
          withCredentials: true,
        }
      );

      setWishlistItems(res.data.wishlist);
    } catch (error) {
      console.log(error);
    }
  };

  // Add item to wishlist
  const addItemToWishlist = async (productId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/wishlist/add-to-wishlist`,
        {
          productId
        },
        {
          withCredentials: true,
        }
      );

      await getWishlistItems();

     return true
    } catch (error) {
      console.log(error);
      alert('Please Login first')
    }
  };


  const deleteProductOfWishlist=async(productId)=>{
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/wishlist/delete-product-of-wishlist`,
        {
            productId
        },
        {
          withCredentials: true,
        }
      );

      await getWishlistItems();

     
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addItemToWishlist,
        getWishlistItems,
        deleteProductOfWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

