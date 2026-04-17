import React from 'react'

function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-[#f1f2ee] text-[#435058] p-4">
      <aside>
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Book Store (Salendra Rakha Wijaya)</p>
      </aside>
    </footer>
  )
}

export default Footer