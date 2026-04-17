import React, { useEffect, useState } from "react";

import { supabase } from "../lib/supabaseClient";
import { useParams } from "react-router-dom";
import image from "../assets/hero/Slider image.svg";
import Shop from "./shop";
import NewHome from "./newHome";
import BestSellingHome from "./bestSellingHome";
import DiscountsHome from "./discountsHome";
import { useCart } from '../context/CartContext'
import Footer from "./footer";

function BookPage() {
  const { categoryName } = useParams();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchBooks = async () => {
      let { data, error } = await supabase.from("books").select(`*, categories!inner(name)` );
      if (categoryName) {
        data = data.filter((b) => b.categories.name.toLowerCase() === categoryName.toLowerCase());
      }
      if (!error) setBooks(data);
    };
    fetchBooks();
  }, [categoryName]);

  const filteredBooks =
    search.trim() === "" && !categoryName
      ? []
      : books.filter((b) =>
          b.title.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <>
    <div className="relative min-h-screen bg-[#f1f2ee] font-Urbanist">
      <div className="max-w-7xl mx-auto">
        <div className="px-4 py-8 md:p-10 flex flex-col md:flex-row items-center justify-center md:justify-start gap-6 md:gap-10">
          <img
            src={image}
            alt="book cover"
            className="w-40 sm:w-48 md:w-56 lg:w-64 rounded-lg shadow-2xl transform hover:scale-105 transition duration-500"
          />
          <div className="text-center md:text-left flex-1">
            <h1 className="text-4xl sm:text-5xl font-Urbanist md:text-6xl lg:text-7xl font-extrabold text-black leading-tight">
              Clive Cussler
            </h1>
            <p className="text-[#435058] text-base font-Urbanist sm:text-lg md:text-xl font-medium mt-2">
              And Boyd Morrison
            </p>
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              <button className="btn btn-sm sm:btn-md border-none hover:bg-[#435058] hover:text-[#DCF763] px-6 py-2 sm:px-8 rounded-full bg-[#DCF763] text-[#435058] transition duration-300 shadow-md">
                More Info
              </button>
              <button className="btn btn-sm sm:btn-md border-none hover:bg-[#435058] hover:text-[#DCF763] px-6 py-2 sm:px-8 rounded-full bg-[#DCF763] text-[#435058] transition duration-300 shadow-md">
                Buy Now
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 md:px-10 flex justify-center mt-6">
          <div className="flex gap-2 w-full max-w-2xl bg-white p-1.5 sm:p-2 rounded-full shadow-lg border border-gray-100">
            <input
              type="text"
              placeholder="Search your favorite book..."
              className="flex-1 min-w-0 bg-transparent font-Urbanist border-none outline-none px-4 sm:px-6 py-2 text-black text-sm sm:text-base placeholder-gray-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-sm sm:btn-md border-none font-Urbanist hover:bg-[#435058] hover:text-[#DCF763] px-5 sm:px-8 rounded-full bg-[#DCF763] text-[#435058] transition duration-300">
              Search
            </button>
          </div>
        </div>

        <div className="px-4 py-8 md:p-10 mt-4 md:mt-8">
          <h2 className="text-xl sm:text-2xl font-Urbanist md:text-3xl font-bold mb-6 sm:mb-8 text-black">
            {search ? `Results for "${search}"` : categoryName ? `Category: ${categoryName}` : "Our Collection"}
          </h2>
          
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
              {filteredBooks.map((book) => (
                <div 
                  key={book.id} 
                  className="group bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100"
                >
                  <div className="aspect-3/4 overflow-hidden font-Urbanist bg-gray-100">
                    <img
                      src={book.image_url}
                      alt={book.title}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="p-3 sm:p-4 md:p-5 flex flex-col grow">
                    <h3 className="font-bold font-Urbanist text-black text-sm sm:text-base leading-snug line-clamp-2 md:min-h-1">
                      {book.title}
                    </h3>
                    <p className="text-[10px] font-Urbanist sm:text-xs text-gray-500 mt-1 uppercase tracking-wide font-semibold">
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
          ) : (
            <div className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-base sm:text-lg">No books found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
    <Shop />
    <NewHome />
    <BestSellingHome />
    <DiscountsHome />
    <Footer/>
    </>
  );
}

export default BookPage;