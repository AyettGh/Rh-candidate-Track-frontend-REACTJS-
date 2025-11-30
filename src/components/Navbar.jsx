import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'



function Navbar() {
    const user=localStorage.getItem('user')

  const navigate=useNavigate()
  
   // Logout handler
  const handleLogout=()=>{
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div>
       <nav className="navbar navbar-expand-lg bg-white navbar-light shadow sticky-top p-0">
      <Link to="/" className="navbar-brand d-flex align-items-center text-center py-0 px-4 px-lg-5">
        <h1 className="m-0 text-primary">JobEntry</h1>
      </Link>
      <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
        <span className="navbar-toggler-icon" />
      </button>
      <div className="collapse navbar-collapse" id="navbarCollapse">
        <div className="navbar-nav ms-auto p-4 p-lg-0">
          <Link to="/" className="nav-item nav-link active">Home</Link>
          <Link to="/about" className="nav-item nav-link">About</Link>
          <Link to="/job-list" className="nav-item nav-link">Job List</Link>

          <Link to="/category" className="nav-item nav-link">Job Category</Link>
          {user && (
            <>
            <Link to="/interview" className="nav-item nav-link ">List interview</Link>
          <Link to="/myPosts" className="nav-item nav-link">My Posts</Link>
          <Link to="/account" className="nav-item nav-link">My account</Link>
          </>
          )}
               </div>
        {!user?(
        <Link to="/login" className="btn btn-primary rounded-0 py-4 px-lg-5 d-none d-lg-block">Login<i className="fa fa-arrow-right ms-3" /></Link>
  

        ):(
 <button onClick={handleLogout} className="btn btn-primary rounded-0 py-4 px-lg-5 d-none d-lg-block">
              Logout <i className="fa fa-arrow-right ms-3" />
            </button>

        )}
      </div>
    </nav>
    </div>
  )
}

export default Navbar
