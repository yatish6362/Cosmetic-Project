import './App.css'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import About from './pages/about';
import Gallery from './pages/gallery';
import Layout from './pages/layout';
import Contactus from './pages/contactus';
import Adminpage from './admin/adminpage';
import {AuthProvider} from './admin/AuthProvider';
import { Adminpanel } from './admin/adminpanel';
import AdminFeedback from './admin/AdminFeedback';
import AdminLayout from './admin/AdminLayout';
import AdminSubscriber from './admin/AdminSubscriber';
import AdminForm from './admin/AdminForm';
import AdminViewProduct from './admin/AdminViewProduct';
import Shop from './pages/shop';
import ProductDetail from './pages/ProductDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import AddBlog from './admin/AddBlog';
import ViewBlogs from './admin/ViewBlogs';
import { UserRegister } from './pages/UserRegister';
import UserLogin from './pages/UserLogin';
import ProtectedRoute from './admin/ProtectedRoute';
import ForgotPassword from './pages/ForgotPassword';
import Cart from './pages/Cart';
import { CartProvider } from './pages/CartProvider';
import UserAuthProvider from './pages/UserAuthProvider';
import UserProtectedRoute from './pages/UserProtectedRoute';
import { WishlistProvider } from './pages/wishlistProvider';
import ProfileInformation from './UserAccount/pages/ProfileInformation';
import ManageAddresses from './UserAccount/pages/ManageAddresses';
import MyWishlist from './UserAccount/pages/MyWishlist';
import MyOrders from './UserAccount/pages/MyOrders';
import Checkout from './pages/Checkout';
import AdminViewOrders from './admin/AdminViewOrders';

function App() {
   
  return (
     <>
     <BrowserRouter>
     <AuthProvider>
      <CartProvider>
        <UserAuthProvider>
           <WishlistProvider>
     <Routes>
      <Route path="/" element={<Layout/>} >
      <Route index element={<Home/>}/>
      <Route path="aboutus" element={<About/>} />
      <Route path="gallery" element={<Gallery/>}/>
      <Route path="userregister" element={<UserRegister/>}/>
      <Route path="userlogin" element={<UserLogin/>}/>
      <Route path="forgotpassword" element={<ForgotPassword/>}/>
      <Route path="contactus" element={<Contactus/>}/>
      <Route path="shop" element={<Shop/>}/>
      <Route path="blog" element={<Blog/>}/>
      <Route path="cart" element={<UserProtectedRoute><Cart/></UserProtectedRoute>}/>
       <Route path="blogdetail/:id" element={<BlogDetail/>}/>
      <Route path="productdetail/:id" element={<ProductDetail/>}/>
      <Route path='profile-information' element={<UserProtectedRoute><ProfileInformation/></UserProtectedRoute>}/>
      <Route path='manage-addresses' element={<UserProtectedRoute><ManageAddresses/></UserProtectedRoute>}/>
      <Route path='mywishlist' element={<UserProtectedRoute><MyWishlist/></UserProtectedRoute>}/>
      <Route path='myorders' element={<UserProtectedRoute><MyOrders/></UserProtectedRoute>}/>
      <Route path="/checkout" element={<UserProtectedRoute><Checkout/></UserProtectedRoute>}/>
      
      
      
      
      </Route>

      <Route path="/adminlogin" element={<Adminpage/>} />

      <Route path="/" element={<ProtectedRoute><AdminLayout/></ProtectedRoute>}>
      <Route path='dashboard' element={<Adminpanel/>} />
      <Route path="feedback" element={<AdminFeedback/>} />
       <Route path="subscriber" element={<AdminSubscriber/>} />
       <Route path="form" element={<AdminForm/>} />
       <Route path="viewproduct" element={<AdminViewProduct/>} />
       <Route path="addblog" element={<AddBlog/>} />
       <Route path="viewblog" element={<ViewBlogs/>} />
       <Route path="vieworders" element={<AdminViewOrders/>} />
       

      </Route>



     </Routes>
      </WishlistProvider>
     </UserAuthProvider>
     </CartProvider>
     </AuthProvider>
     </BrowserRouter>
</>
  )
}

export default App
