import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Forget() {
    const [email,setEmail] =useState('')
    const[error,setError] =useState('')
    const [isLoading,setIsLoading]=useState(false)
    const navigate=useNavigate()
    const handleSubmit=async (e) => {
        e.preventDefault()
        setError('')
        //validate simple email
       if(!email)
       {
        setError('enter your email:')
        return
       }

       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('enter a valid email')
      return
    }
    setIsLoading(true)
    try {
        const response=await api.Forget({email})
        console.log('password reset email sent',response)
        if (response)
        {
            navigate('/login')
        }

        
    } catch (error) {
        console.error(error)
        let errorMsg="an error is occured"
        if (error.response?.data?.message)
        {
            errorMsg=error.response.data?.message
        }
        else if (error.message){
          errorMsg=error.message
        }
        
    }
    finally{
        setIsLoading(false)
    }

    }
  return (
    <div>
      <div>
      {/* Header */}
      <div className="container-xxl py-5 bg-dark page-header mb-5">
        <div className="container my-5 pt-5 pb-4">
          <h1 className="display-3 text-white mb-3 animated slideInDown">Mot de passe oublié</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb text-uppercase">
              <li className="breadcrumb-item"><a href="#">Accueil</a></li>
              <li className="breadcrumb-item"><a href="#">Pages</a></li>
              <li className="breadcrumb-item text-white active" aria-current="page">Mot de passe oublié</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Main Content */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Mot de passe oublié</h1>
          <div className="row g-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-12">
                      <div className="form-floating">
                        <input
                          type="email"
                          className={`form-control ${error ? 'is-invalid' : ''}`}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          id="email"
                          placeholder="Votre Email"
                          name="email"
                        />
                        <label htmlFor="email">Votre Email</label>
                        {error && <div className="invalid-feedback">{error}</div>}
                      </div>
                      {/* <p className="text-muted mt-2">
                        Entrez l'adresse email associée à votre compte pour recevoir un lien de réinitialisation.
                      </p> */}
                    </div>
                    <div className="col-12">
                      <button
                        className="btn btn-primary w-100 py-3"
                        type="submit"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Envoi en cours...
                          </>
                        ) : (
                          'Envoyer le lien de réinitialisation'
                        )}
                      </button>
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

export default Forget
