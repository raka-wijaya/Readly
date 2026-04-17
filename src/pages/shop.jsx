import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

function Shop() {
    const [categories, setCategories] = useState([])
    
    useEffect(() => {
        const fetchCategories = async () => {
            const { data, error } = await supabase.from('categories').select(`id, name, books(count)`)
            if (!error) setCategories(data)
        }
        fetchCategories()
    }, [])

  return (
    <div className='px-4 py-8 md:p-10 bg-[#f1f2ee]'>
        <h1 className='text-xl sm:text-2xl font-Urbanist md:text-3xl font-bold mb-6 sm:mb-8'>Pick Your Favorite Genre</h1>

        <div className='flex flex-wrap justify-center md:grid md:grid-cols-3 lg:grid-cols-5 gap-6'>
            {categories.map((cat) => (
                <div key={cat.id} className='w-[167px] md:w-auto bg-white rounded-2xl p-5'>
                    <h3 className='font-bold text-[#435058] font-Urbanist'>{cat.name}</h3>
                    <p className='text-sm text-gray-400'>{cat.books?.[0]?.count || 0} Items</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Shop