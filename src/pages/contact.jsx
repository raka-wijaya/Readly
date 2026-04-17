import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

function ContactUs() {
  const whatsappLink = `https://wa.me/6281333625421`; // Format internasional untuk WhatsApp

  return (
    <section className="px-4 py-8 md:p-10 bg-[#f1f2ee] font-Urbanist">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm p-8 md:p-12 flex flex-col items-center text-center">
        
        <div className="bg-[#DCF763] p-4 rounded-full mb-6">
         <FontAwesomeIcon 
            icon={faWhatsapp} 
            className="text-[#435058] text-4xl" 
          />
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-[#435058] mb-4">
          Tertarik dengan website seperti ini?
        </h2>
        <p className="text-[#435058]/70 text-lg mb-8 max-w-lg">
          Kami siap membantu Anda membangun platform impian. Silakan hubungi kami untuk konsultasi atau pertanyaan lebih lanjut.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#DCF763] text-[#435058] transition duration-300 hover:bg-[#435058] hover:text-[#DCF763] px-8 py-4 rounded-2xl font-bold"
          >
            Hubungi via WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}

export default ContactUs;