import { createContext, useState } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Get all cart items
  const getCartItems = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/cart/get-all-items`,
        {
          withCredentials: true,
        }
      );

      setCartItems(res.data.cart);
    } catch (error) {
      console.log(error);
    }
  };

  // Add item to cart
  const addItem = async (productId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/cart/add-to-cart`,
        {
          productId
        },
        {
          withCredentials: true,
        }
      );

      await getCartItems();

      return true
    } catch (error) {
      console.log(error);
      alert('Please Login first')
    }
  };

  // Remove item from cart
  const removeItem = async (productId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/cart/remove`,
        {
            productId
        },
        {
          withCredentials: true,
        }
      );

      await getCartItems();


    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct=async(productId)=>{
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/cart/delete-product`,
        {
            productId
        },
        {
          withCredentials: true,
        }
      );

      await getCartItems();

     
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        getCartItems,
        deleteProduct
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

