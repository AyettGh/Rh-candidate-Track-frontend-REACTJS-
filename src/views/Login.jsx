import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'



function Login() {
    const [data,setData]=useState([])
    const changeHandler=(e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        })
    }
    const navigate=useNavigate()
     const login=async(e)=>{
      e.preventDefault()
      try {
        const response=await api.Login(data)
        console.log('user data',response.data)
        localStorage.setItem('user',JSON.stringify(response.data.user))
        navigate('/')
        
      } catch (error) {
        console.error(error)
      }

    } 
  return (
    <div>
      <div>
      {/* Header End */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Login</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item"><a href="#">Pages</a></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Login</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Header End */}
      {/* Contact Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Sign in</h1>
          <div className="row g-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <form onSubmit={login} >
      <div className="row g-3">
        <div className="col-md-12">
          <div className="form-floating">
            <input
              type="email"
              className="form-control"
             onChange={changeHandler}
              name="email"
              id="email"
              placeholder="Your Email"
              required
            />
            <label htmlFor="email">Your Email</label>
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-floating">
            <input
              type="password"
              className="form-control"
              onChange={changeHandler}
              //name like we write it in the back
              name="password"
              id="password"
              placeholder="Your Password"
              required
            />
            <label htmlFor="password">Your Password</label>
          </div>
        </div>
        <div className="col-12">
          <button className="btn btn-primary w-100 py-3" type="submit" >
       login
          </button>
        </div>
        <div className="d-flex justify-content-between mt-3">
          <Link to="/register" type="button" className="btn btn-link text-primary">
            Create an account
          </Link>
          <Link  to="/forget" type="button" className="btn btn-link text-primary" >
            Forgot password?
          </Link>
        </div>
      </div>
    </form>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Login
