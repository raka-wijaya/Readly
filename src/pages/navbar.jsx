import React, { useEffect, useState } from 'react';
import bookIcon from '../assets/navbar/book.svg';
import { supabase } from '../lib/supabaseClient';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [categories, setCategories] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(false);
  const [openCart, setOpenCart] = useState(false);

  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const navigate = useNavigate()

  const handleCo = () => {
    setOpenCart(false)
    navigate('/checkout')
  }

  const total = cart.reduce((sum, item) => {
    const price = item.discount_price ?? item.price
    const qty = item.qty ?? 1
    return sum + price * qty
  }, 0
)

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*');
  
      if (!error) setCategories(data);
    };
    fetchCategories();
  }, []);

  return (
    <nav className="bg-[#f1f2ee] w-full px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50 font-Urbanist">

      <div className='flex gap-2 items-center cursor-pointer group'>
        <img src={bookIcon} alt="Logo" className='w-8 h-8' />
        <h1 className='text-2xl font-extrabold text-[#435058] tracking-tight'>Readly</h1>
      </div>

      <div className="hidden lg:flex gap-2 items-center font-semibold">
        <Link to={'/'} className="text-[#435058] font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-4 py-2 transition duration-300">
          Home
        </Link>

        <div className="relative">
          <button
            onClick={() => setOpenCategory(!openCategory)}
            className="flex items-center text-[#435058] font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-4 py-2"
          >
            Category
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>

          {openCategory && (
            <div className="absolute left-0 top-full mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
      
              <Link
                to="/"
                className="block px-5 py-3 font-Urbanist text-sm hover:bg-gray-100"
                onClick={() => setOpenCategory(false)}
              >
                All Collections
              </Link>

              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.name.toLowerCase()}`}
                  onClick={() => setOpenCategory(false)}
                  className="block px-5 py-3 text-sm text-[#435058] hover:bg-[#435058] font-Urbanist hover:text-[#DCF763]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link to={'/new-arrivals'} className="text-[#435058] font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-4 py-2 transition duration-300">
          New Arrivals
        </Link>
        <Link to={'/best-selling'} className="text-[#435058] font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-4 py-2 transition duration-300">
          Best Selling Books
        </Link>
        <Link to={'/Deal-Of-The-Day'}  className="text-[#435058] hover:bg-[#435058] font-Urbanist hover:text-[#DCF763] rounded-full px-4 py-2 transition duration-300">
          Deal Of The Day
        </Link>
        <Link to={'/contact'} className="text-[#435058] hover:bg-[#435058] font-Urbanist hover:text-[#DCF763] rounded-full px-4 py-2 transition duration-300">
          Contact Us
        </Link>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button onClick={() => setOpenCart(!openCart)} className="relative p-2 text-[#435058] hover:bg-white rounded-full transition shadow-sm border border-transparent hover:border-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">{cart.length}</span>
          )} 
        </button>

        <button className="hidden md:block hover:bg-[#435058] hover:text-[#DCF763] px-7 py-2.5 rounded-full font-bold bg-[#DCF763] text-[#435058] transition duration-300">
          Login
        </button>

        <button 
          className="lg:hidden p-2 text-[#435058]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18 18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {openCart && (
        <div className="absolute right-4 md:right-6 top-16 w-[calc(100vw-2rem)] md:w-96 bg-white rounded-2xl shadow-xl p-4 z-50">
          <h3 className="font-bold font-Urbanist mb-3 text-[#435058]">
            Shopping Cart
          </h3>

          {cart.length === 0 ? (
            <p className="text-sm font-Urbanist text-gray-400">
              Cart is empty
            </p>
          ) : (
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {cart.map((item, index) => (
                <div key={index} className="flex gap-3 items-center border-b pb-2">
                  
                  <img 
                    src={item.image_url}
                    className="w-12 h-16 object-cover rounded"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-bold line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-xs font-Urbanist text-gray-400">
                      Rp {(item.discount_price ?? item.price).toLocaleString('id-ID')}
                    </p>
                  </div>
                  {item.isDiscount ? (
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 line-through">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-xs font-bold text-red-500">
                        Rp {item.finalPrice.toLocaleString('id-ID')}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-[#435058]">
                      Rp {item.price.toLocaleString('id-ID')}
                    </span>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300"
                    >
                      -
                    </button>

                    <span className="text-sm font-bold">
                      {item.qty ?? 1}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300"
                    >
                      +
                    </button>
                    </div>

                  <button onClick={() => removeFromCart(index)} className="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}


          {cart.length > 0 && (
            <>
            <div className="mt-3 pt-2 flex justify-between font-bold">
              <span>Total</span>
              <span>
                Rp {total.toLocaleString('id-ID')}
                </span>
            </div>
            <button onClick={handleCo} className="mt-3 w-full bg-[#DCF763] text-[#435058] font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] py-2 rounded-xl">
              Checkout
            </button>
            </>
          )}
        </div>
      )}

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden flex flex-col p-6 gap-4">
          <Link to={'/'} className="text-left font-bold text-[#435058] font-Urbanist py-2 border-b">Home</Link>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Categories</p>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.name.toLowerCase()}`}
                className="text-left text-sm bg-[#f1f2ee] p-3 font-Urbanist rounded-xl text-[#435058]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <Link to={'/new-arrivals'} className="text-left font-bold text-[#435058] font-Urbanist py-2 border-b">
          New Arrivals
          </Link>
          <Link to={'/best-selling'} className="text-left font-bold text-[#435058] font-Urbanist py-2 border-b">
          Best Selling Books
          </Link>
          <Link to={'/Deal-Of-The-Day'} className="text-left font-bold text-[#435058] font-Urbanist py-2 border-b">
          Deal Of The Day
          </Link>
          <Link to={'/contact'} className="text-left font-bold text-[#435058] font-Urbanist py-2 border-b">
          Contact Us
          </Link>
          <button className="mt-4 bg-[#435058] text-[#DCF763] hover:bg-[#DCF763] hover:text-[#435058] py-3 rounded-xl font-Urbanist font-bold">Login</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;