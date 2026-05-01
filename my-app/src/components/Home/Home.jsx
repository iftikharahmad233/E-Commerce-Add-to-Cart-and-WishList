import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Banner/Banner'
import Product from '../products/Product'
import Cart from '../Cart/Cart'
import Wishlist from '../Wishlist/Wishlist'
import OrderSummary from '../OrderSummary/OrderSummary'
import OrderPlace from '../OrderPlace/OrderPlace'
import Footer from '../Footer/Footer'




const Home = () => {

  const [searchterm, setSearchTerm] = useState(''); 
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePanel, setActivePanel] = useState(null)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [orderSummary, setOrderSummary] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });


// calculation
const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

const totalitem = cart.reduce((acc, item) => acc + item.quantity, 0);
const shippingFee = totalitem * 2;
const orderTotal = subtotal + shippingFee;
 

  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', changeNavbar);
  },[]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [cart, wishlist]);

  const handleScroll =()=>{
    const section = document.getElementById('product-section');
    if(section){
      section.scrollIntoView({behavior:'smooth'})
    }
  }

  const handlePanel = (tabName) =>{
    setActivePanel((prev)=>(
      prev === tabName ? null : tabName
    ))
  }

  const handleClose = ()=> setActivePanel(null) ;

  // Remove cart item
  const removeFromCart = (productId) =>{
    setCart((prev) => prev.filter((item) => item.id !== productId));
    
  }

  // Quality Incremnt
  const quantityIncrement = (product) =>{
    setCart((prev) => prev.map((item) => item.id === product.id ? {...item, quantity: item.quantity + 1} : item));
  }

   // Quality Decremnt
  const quantityDecrement = (product) =>{
    setCart((prev) => prev.map((item) => item.id === product.id ? {...item, quantity: Math.max(1, item.quantity - 1)} : item));
  }

  
  //  FIXED
  const addToCart = (product) =>{
    const isAlreadyInCart = cart.find((item) => item.id === product.id);
    if(isAlreadyInCart)
    {

      alert('Product is already in the cart!');
      return;
    }
    setCart((prev) => [...prev, {...product, quantity: 1}]);
  }

  // Wishlist Function
  const addToWishlist = (product) =>{
    const isInWishlist = wishlist.some(item=> item.id === product.id);
    if(isInWishlist){
      setWishlist(wishlist.filter(item=>item.id !== product.id));
    }
    else
    {
      const addedDate = new Date().toLocaleString('en-GB');
      setWishlist([...wishlist, {...product,addedDate}]);
    }
    } 

    // clear wishlist
    const clearWishlist = () =>{
      setWishlist([]);
    }



  return (
    <>
    <Navbar handleScroll={handleScroll} setSearchTerm={setSearchTerm} isScrolled={isScrolled} handlePanel={handlePanel} totalitem={totalitem} wishlist={wishlist} />
    <Banner />
    <Product searchterm={searchterm} addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} />
    <Cart activePanel={activePanel} handleClose={handleClose} cart={cart} removeFromCart={removeFromCart} quantityIncrement={quantityIncrement} quantityDecrement={quantityDecrement} subtotal={subtotal} shippingFee={shippingFee} orderTotal={orderTotal} setOrderSummary={setOrderSummary} />
    <Wishlist activePanel={activePanel} handleClose={handleClose} wishlist={wishlist} addToCart={addToCart} clearWishlist={clearWishlist} />
     {
      orderSummary && <OrderSummary cart={cart} subtotal={subtotal} shippingFee={shippingFee} orderTotal={orderTotal} setOrderPlaced={setOrderPlaced} setOrderSummary={setOrderSummary} setCart={setCart} />
     }
     {
      orderPlaced && <OrderPlace setOrderPlaced={setOrderPlaced} />
     }
     <Footer />
    </>
  )
}

export default Home