import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useCart } from '../context/CartContext'
import Footer from './footer'

function BestSellingNavbar() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchBooks = async () => {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('price', { ascending: true })
        .limit(5)

      if (!error) {
        setBooks(data)
      }
      setLoading(false)
    }
    fetchBooks()
  }, [])
  return (
    <>
    <div className='px-4 py-8 md:p-10 bg-[#f1f2ee] min-h-screen'>
      <h1 className='text-xl sm:text-2xl font-Urbanist md:text-3xl font-bold mb-6 sm:mb-8 text-[#435058]'>
        Best Selling
      </h1>

      {loading?(
        <div className='flex justify-center items-center'>
          <span className="loading loading-dots loading-lg"></span>
        </div>
      ) : (
        <div className='flex flex-wrap justify-center md:grid md:grid-cols-3 lg:grid-cols-5 gap-6'>
          {books.map((book) => (
            <div key={book.id} className='w-[167px] md:w-auto relative bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col'>
              <span className='absolute top-3 left-3 z-10 bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase'>
                Best
              </span>

              <div className='aspect-3/4 bg-gray-100 mb-4 overflow-hidden rounded-xl'>
                <img 
                  src={book.image_url} 
                  alt={book.title} 
                  className='w-full h-full object-cover' 
                />
              </div>

              <div className='space-y-1 flex-1 flex flex-col'>
                <h3 className='font-bold text-[#435058] font-Urbanist leading-tight line-clamp-2 uppercase text-sm md:text-base'>
                  {book.title}
                </h3>
                <p className='text-xs md:text-sm text-gray-400 font-medium'>
                  {book.author}
                </p>
                
            
                <div className="mt-auto pt-3 sm:pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                  <span className="font-bold font-Urbanist text-xs sm:text-sm md:text-base text-[#435058]">
                    Rp {book.price?.toLocaleString('id-ID')}
                  </span>
                  <button onClick={() => addToCart(book)} className="btn btn-xs sm:btn-sm border-none bg-[#DCF763] text-[#435058] hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-3 py-1 w-full sm:w-auto">
                    Add
                  </button>
                </div>
              </div> 
            </div>
          ))}
        </div>
      )}
    </div>
    <Footer/>
    </>
  )
}

export default BestSellingNavbar