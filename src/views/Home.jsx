import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

function Home() {
  return (
    <div>
  <div className="container-xxl bg-white p-0">
    
    {/* Navbar Start */}
   <Navbar/>
    {/* Navbar End */}
<Outlet/>
    {/* Testimonial End */}
    {/* Footer Start */}
   <Footer/>
    {/* Footer End */}
    {/* Back to Top */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top"><i className="bi bi-arrow-up" /></a>
  </div>
</div>

  )
}

export default Home
