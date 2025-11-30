import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Register() {
    const[data,setData]=useState({role:'candidate'})
    const [errors,setErrors]=useState({})//gestio, d'erreur
    const changeHandler=(e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        })
        if(errors[e.target.name])
        {
          setErrors({
            ...errors,
            [e.target.name]:null
          })
        }
    }

const validateForm=()=>
  {
 const newErrors={}
  if (!data.firstName) newErrors.firstName="name is obtained"
  if (!data.lastName) newErrors.lastName="lastname is obtained"
  if (!data.email) newErrors.email="email is obtained"
  if (!data.password || data.password.length<3) newErrors.password="password not accepted too short"
   setErrors(newErrors)
   return Object.keys(newErrors).length===0

  }
    const navigate=useNavigate()
    const register=async(e)=>{
      e.preventDefault()
      if(!validateForm()) return 
        try {
            const response=await api.Register(data)
            console.log('condidate data',response.data.can)
            navigate('/login')
            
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
          <h1 className="display-3 text-white mb-3 animated slideInDown">Register</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item"><a href="#">Pages</a></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Register</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Header End */}
      {/* Contact Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Register</h1>
          <div className="row g-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <form 
                onSubmit={register}
                >
                  <div className="row g-3">
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                         onChange={changeHandler}
                          id="nom"
                          placeholder="Your Name"
                          name="firstName"
                        />
                        <label htmlFor="nom">firstName</label>
                        {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                     </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                          id="prenom"
                          placeholder="lastName"
                          name="lastName"
                        />
                        <label htmlFor="prenom">lastName</label>
                        {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        onChange={changeHandler}
                          id="email"
                          placeholder="email"
                          name="email"
                        />
                        <label htmlFor="email">Email</label>
                         {
                        errors.email
                         && 
                        <div className="invalid-feedback">
                            {errors.email}
                            </div>
                            } 
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="text"
                          className="form-control"
                         onChange={changeHandler}
                          id="adresse"
                          placeholder="adresse"
                          name="adresse"
                        />
                        <label htmlFor="adresse">Adresse</label>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="tel"
                          className="form-control"
                          onChange={changeHandler}
                          id="telephone"
                          placeholder="telephone"
                          name="phoneNumber"
                        />
                        <label htmlFor="telephone">Telephone</label>
                      </div>
                    </div>
                    
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                         onChange={changeHandler}
                          name="password"
                          id="motDePasse"
                          placeholder="motDePasse"
                        />
                        <label htmlFor="motDePasse">Mot De Passe</label>
                       {
                        errors.password && 
                         
                        <div className="invalid-feedback">
                            {errors.password}
                            </div>
                            } 
                      </div>
                    </div>
                    <div className="col-12">
                      <button className="btn btn-primary w-100 py-3" type="submit">Register</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-md-3"></div>
          </div>
        </div>
      </div>
      {/* Contact End */}
    </div>
    </div>
  )
}

export default Register
