import React, { useState } from 'react'; 
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import Footer from './footer';

function Checkout() {
  const { cart } = useCart(); 
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nama: '',
    alamat: ''
  });

  const [alert, setAlert] = useState({
    show: false,
    type: "",
    message: ""
  });

  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => {
    const price = item.discount_price ?? item.price;
    const qty = item.qty ?? 1;
    return sum + price * qty;
  }, 0);


  const handleConfirmOrder = async () => {
    if (!formData.nama || !formData.alamat) {
      setAlert({
        show: true,
        type: "error",
        message: "Please fill in your name and address!"
      });
      return;
    }

    if (cart.length === 0) {
      setAlert({
        show: true,
        type: "error",
        message: "Cart is empty!"
      });
      return;
    }

    setLoading(true);

    try {

      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_name: formData.nama,
          customer_address: formData.alamat
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cart.map(item => ({
        order_id: orderData.id,
        book_id: item.id,
        quantity: item.qty ?? 1,
        price_at_checkout: item.discount_price ?? item.price
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      setAlert({
        show: true,
        type: "success",
        message: "Order saved successfully!"
      });

      // clearCart();
      setTimeout(() => {
        navigate('/');
      }, 2500)

    } catch (error) {
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save order: " + error.message
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      <div className="px-4 py-8 md:p-10 bg-[#f1f2ee] font-Urbanist grid grid-cols-1 lg:grid-cols-2 gap-10">

        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-2xl font-extrabold mb-6 text-[#435058]">
            Shipping Information
          </h2>

          {alert.show && (
            <div 
              role="alert" 
              className={`alert mb-4 ${
                alert.type === "error" ? "alert-error" : "alert-success"
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                {alert.type === "error" ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                )}
              </svg>

              <span>{alert.message}</span>
            </div>
          )}

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-1">
                Full Name
              </label>
              <input 
                type="text" 
                className="w-full p-3 border-none rounded-xl outline-none bg-[#f1f2ee]" 
                placeholder="Enter your name..." 
                onChange={(e) =>
                  setFormData({...formData, nama: e.target.value})
                }
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-1">
                Full Address
              </label>
              <textarea 
                className="w-full p-3 border-none rounded-xl outline-none bg-[#f1f2ee]" 
                rows="3" 
                placeholder="Enter your address..."
                onChange={(e) =>
                  setFormData({...formData, alamat: e.target.value})
                }
              />
            </div>

            <button 
              type="button"
              disabled={loading}
              onClick={handleConfirmOrder}
              className="w-full bg-[#DCF763] text-[#435058] hover:bg-[#435058] hover:text-[#DCF763] py-4 rounded-xl font-bold text-lg transition"
            >
              {loading ? (
              <>
              <span className="loading loading-dots loading-lg"></span>
              </>
              ) : (
                "Confirm Order")}
            </button>
          </form>
        </div>


        <div className="bg-white p-6 rounded-2xl h-fit">
          <h2 className="text-xl font-bold mb-4">
            Ringkasan Pesanan
          </h2>

          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {cart.map((item, index) => (
              <div key={index} className="flex justify-between items-center pb-4">
                
                <div className="flex gap-3">
                  <img 
                    src={item.image_url} 
                    alt={item.title} 
                    className="w-16 h-20 object-cover rounded-lg" 
                  />

                  <div>
                    <p className="font-bold text-sm line-clamp-1">
                      {item.title}
                    </p>

                    <p className="text-xs text-gray-500">
                      {item.qty ?? 1} x Rp {(item.discount_price ?? item.price)
                        .toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>

                <p className="font-bold text-sm">
                  Rp {(
                    (item.discount_price ?? item.price) *
                    (item.qty ?? 1)
                  ).toLocaleString('id-ID')}
                </p>

              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-300">
            <div className="flex justify-between text-lg font-extrabold text-[#435058]">
              <span>Total Pembayaran</span>
              <span>Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout