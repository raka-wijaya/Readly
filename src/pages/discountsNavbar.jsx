import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useCart } from '../context/CartContext'
import Footer from './footer'

function DiscountsNavbar() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true)
      const now = new Date().toISOString()
      
      
      const { data, error } = await supabase
        .from('books')
        .select(`
          *,
          discounts!inner (*)
        `)
        .filter('discounts.start_date', 'lte', now)
        .filter('discounts.end_date', 'gte', now)
        .order('price', { ascending: false })
        .limit(10)

      if (error) {
        console.error("Error fetching discounts:", error.message)
      } else {
        setBooks(data)
      }
      setLoading(false)
    }

    fetchBooks()
  }, [])

  const getDiscountData = (book) => {
    if (!book.discounts || book.discounts.length === 0) return null

    const now = new Date()
    const active = book.discounts.find(d => {
      const start = new Date(d.start_date)
      const end = new Date(d.end_date)
      return start <= now && end >= now
    })

    if (!active) return null

    const originalPrice = Number(book.price)
    const discountValue = Number(active.value)
    let finalPrice = originalPrice

    if (active.type === "percentage") {
      finalPrice = originalPrice - (originalPrice * discountValue / 100)
    } else if (active.type === "fixed") {
      finalPrice = originalPrice - discountValue
    }

    return {
      ...active,
      finalPrice: Math.round(finalPrice),
      percentText: active.type === "percentage" ? `${active.value}%` : null
    }
  }

  return (
    <>
    <div className='px-4 py-8 md:p-10 bg-[#f1f2ee] min-h-screen'>
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h1 className='text-xl sm:text-2xl font-Urbanist md:text-3xl font-bold text-[#435058]'>
          Deals of the Day
        </h1>
        <div className="bg-red-100 text-red-600 px-3 py-1 rounded-lg text-sm font-bold animate-pulse">
          Limited Offer
        </div>
      </div>

      {loading ? (
        <div className='flex justify-center items-center py-20'>
          <span className="loading loading-dots loading-lg"></span>
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-20 text-gray-500 font-Urbanist">
          No active discounts available right now.
        </div>
      ) : (
        <div className='flex flex-wrap justify-center md:grid md:grid-cols-3 lg:grid-cols-5 gap-6'>
          {books.map((book) => {
            const discount = getDiscountData(book)

            return (
              <div key={book.id} className='w-[167px] md:w-auto relative bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col group'>
                
                {discount && (
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                    <span className='bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase shadow-sm'>
                      SALE
                    </span>
                    {discount.percentText && (
                      <span className='bg-orange-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm text-center'>
                        -{discount.percentText}
                      </span>
                    )}
                  </div>
                )}

                <div className='aspect-3/4 bg-gray-100 mb-4 overflow-hidden rounded-xl'>
                  <img 
                    src={book.image_url} 
                    alt={book.title} 
                    className='w-full h-full' 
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

                    {discount ? (
                      <div className="flex flex-col">
                        <span className="text-gray-400 line-through text-[10px] sm:text-xs">
                          Rp {book.price?.toLocaleString('id-ID')}
                        </span>
                        <span className="font-bold text-red-500 font-Urbanist text-xs sm:text-sm md:text-base">
                          Rp {discount.finalPrice?.toLocaleString('id-ID')}
                        </span>
                      </div>
                    ) : (
                      <span className="font-bold font-Urbanist text-xs sm:text-sm md:text-base text-[#435058]">
                        Rp {book.price?.toLocaleString('id-ID')}
                      </span>
                    )}

                    <button onClick={() => addToCart({...book, finalPrice: discount ? discount.finalPrice : book.price, isDiscount: !!discount})} className="btn btn-xs sm:btn-sm border-none bg-[#DCF763] text-[#435058] hover:bg-[#435058] hover:text-[#DCF763] rounded-full px-4 py-1 w-full sm:w-auto transition-colors font-bold">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
    <Footer/>
    </>
  )
}

export default DiscountsNavbar