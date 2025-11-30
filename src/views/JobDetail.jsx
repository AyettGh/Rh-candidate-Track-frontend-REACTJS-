import React, { useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom";
import api from '../services/api';
import candidature from '../services/candidature';

import Swal from 'sweetalert2';
import {
  FaCheck,
} from "react-icons/fa";

function JobDetail() {
 
   const { id } = useParams();
  const [offer, setOffer] = useState(null);
  //postuler in offer
  const [applicationSuccess,setApplicationSuccess]=useState(false)
  const [candidateData,setCandidateData]=useState(null)
  const [filePreview,setFilePreview]=useState(null)
  //submit
  const [isApplying,setIsApplying]=useState(false)

  //
  const fetchOfferById = async () => {
    try {
      const response = await api.getOfferById(id);
      setOffer(response.data.offer);
      console.log("Offer:", response.data.offer);
      const user=localStorage.getItem('user')
      if(user)
      {
        const parseUser=JSON.parse(user)
        console.log('parseuser',parseUser)
        if (parseUser && parseUser._id)
        {
          setCandidateData({
          ...parseUser,
          motivationLetter:"",
        })} 
      }
    } catch (error) {
      console.error("Axios Error:", error.response?.data || error.message);
    }
  };
 //postuler in offer when i will enter the data in the input
  const handleInputChange =(e)=>{
    const {name,value}= e.target
    setCandidateData({
      ...candidateData,
      [name]:value
    })

  }
 //postuler in offer for the pdf files 

  const handleFileChange=(e)=>{
    const file=e.target.files[0]
    if(file)
    {
      setFilePreview(file.name)
    }
  }

  //submit the offer a postuler
  const handleSubmit =async(e)=>{
    e.preventDefault()
    setIsApplying(true)
    if(!candidateData)
    {
      Swal.fire({
        title:"connexion required",
        text:"please connect to post",
        icon:"warning",
        confirmButtonText:"OK",
      })
      setIsApplying(false)
      return
    }
    try {
      
      const formData=new FormData()
      formData.append("candidate",candidateData._id)
      formData.append("offer",id)
      formData.append("motivationLetter",candidateData.motivationLetter)

      const cvFile=e.target.cv.files[0]
      if(cvFile)
      {
        formData.append("cv",cvFile)
      }
      const response=await candidature.createCandidature(formData)
      if(response)
      {
        setApplicationSuccess(true)
        Swal.fire({
          title:'success',
          text:'your candidature has been sent',
          icon:"success",
          confirmButtonText:"ok",

        })
      }

    } catch (error) {
      console.error("error",error)
      Swal.fire({
        title:"error",
        text:"error in the post candidature",
        icon:"error",
        confirmButtonText:"ok",
      })
      
    }
    finally{
      setIsApplying(false)
    }
  }



  useEffect(() => {
    if (id) fetchOfferById();

  }, [id]);
  return (
    <div>
  <div className="container-xxl bg-white p-0">
    {/* Navbar Start */}
  
    {/* Navbar End */}
    {/* Header End */}
    <div className="container-xxl py-5 bg-dark page-header mb-5">
      <div className="container my-5 pt-5 pb-4">
        <h1 className="display-3 text-white mb-3 animated slideInDown">Job Detail</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb text-uppercase">
            <li className="breadcrumb-item"><a href="#">Home</a></li>
            <li className="breadcrumb-item"><a href="#">Pages</a></li>
            <li className="breadcrumb-item text-white active" aria-current="page">Job Detail</li>
          </ol>
        </nav>
      </div>
    </div>
    {/* Header End */}
    {/* Job Detail Start */}
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="row gy-5 gx-4">
          <div className="col-lg-8">
            <div className="d-flex align-items-center mb-5">
              <img className="flex-shrink-0 img-fluid border rounded" src="img/com-logo-2.jpg" alt style={{width: 80, height: 80}} />
              <div className="text-start ps-4">
                <h3 className="mb-3">{offer?.title}</h3>
                <span className="text-truncate me-3"><i className="fa fa-map-marker-alt text-primary me-2" />{offer?.localisation}</span>
                <span className="text-truncate me-3"><i className="far fa-clock text-primary me-2" />{offer?.category?.name}</span>
                <span className="text-truncate me-0"><i className="far fa-money-bill-alt text-primary me-2" />{offer?.salary}</span>
              </div>
            </div>
            <div className="mb-5">
              <h4 className="mb-3">Job description</h4>
              <p>{offer?.description}</p>
              <h4 className="mb-3">Responsibility</h4>
              <p>{offer?.status}</p>
            {/*   <ul className="list-unstyled">
                <li><i className="fa fa-angle-right text-primary me-2" />Dolor justo tempor duo ipsum accusam</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Elitr stet dolor vero clita labore gubergren</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Rebum vero dolores dolores elitr</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Est voluptua et sanctus at sanctus erat</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Diam diam stet erat no est est</li>
              </ul> */}
              <h4 className="mb-3">Qualifications</h4>
              <p>{offer?.exigence}</p>
             {/*  <ul className="list-unstyled">
                <li><i className="fa fa-angle-right text-primary me-2" />Dolor justo tempor duo ipsum accusam</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Elitr stet dolor vero clita labore gubergren</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Rebum vero dolores dolores elitr</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Est voluptua et sanctus at sanctus erat</li>
                <li><i className="fa fa-angle-right text-primary me-2" />Diam diam stet erat no est est</li>
              </ul> */}
            </div>
           {/* Formulaire de candidature */}
              <div className="p-4 bg-white rounded-3 shadow-sm">
                <h4 className="mb-4 fw-bold border-bottom pb-3">
                  Postuler à cette offre
                </h4>
                {applicationSuccess ? (
                  <div className="alert alert-success rounded-3">
                    <h5>Votre candidature a été envoyée avec succès!</h5>
                    <p className="mb-0">
                      L'entreprise examinera votre profil et vous contactera si
                      votre candidature est retenue.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-medium">
                          Nom complet
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          className="form-control rounded-3"
                          placeholder="Votre nom"
                          value={
                            candidateData
                              ? `${candidateData.firstName} ${candidateData.lastName}`
                              : ""
                          }
                          readOnly
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label fw-medium">Email</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control rounded-3"
                          placeholder="Votre email"
                          value={candidateData?.email || ""}
                          readOnly
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-medium">
                          CV (PDF, DOC, DOCX)
                        </label>
                        <div className="input-group">
                          <input
                            type="file"
                            name="cv"
                            className="form-control rounded-3"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            id="cvInput"
                          />
                        </div>
                        {filePreview && (
                          <div className="mt-2 text-muted small">
                            <FaCheck className="text-success me-1" />
                            Fichier sélectionné: {filePreview}
                          </div>
                        )}
                        <small className="text-muted">Max. 5MB</small>
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-medium">
                          Lettre de motivation
                        </label>
                        <textarea
                          className="form-control rounded-3"
                          name="motivationLetter"
                          rows={5}
                          placeholder="Pourquoi êtes-vous le candidat idéal pour ce poste?"
                          value={candidateData?.motivationLetter || ""}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="col-12">
                        <button
                          className="btn btn-primary w-100 py-3 rounded-pill"
                          type="submit"
                          disabled={isApplying || !candidateData}
                        >
                          {isApplying ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2"></span>
                              Envoi en cours...
                            </>
                          ) : (
                            "Postuler maintenant"
                          )}
                        </button>
                        {!candidateData && (
                          <div className="mt-3 text-center">
                            <p className="text-danger fw-medium">
                              Vous devez être connecté pour postuler
                            </p>
                            <Link
                              to="/login"
                              className="btn btn-outline-primary"
                            >
                              Se connecter
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
                )}
              </div>

          </div>
          <div className="col-lg-4">
            <div className="bg-light rounded p-5 mb-4 wow slideInUp" data-wow-delay="0.1s">
              <h4 className="mb-4">Job Summery</h4>
              <p><i className="fa fa-angle-right text-primary me-2" />Posted on:{offer?.createdAt}</p>
              <p><i className="fa fa-angle-right text-primary me-2" />Job Nature:  {offer?.category?.name}</p>
              <p><i className="fa fa-angle-right text-primary me-2" />Salary: {offer?.salary}</p>
              <p><i className="fa fa-angle-right text-primary me-2" />Location: {offer?.localisation}</p>
              <p className="m-0"><i className="fa fa-angle-right text-primary me-2" />Date Line:{offer?.dateFin}</p>
            </div>
            <div className="bg-light rounded p-5 wow slideInUp" data-wow-delay="0.1s">
              <h4 className="mb-4">Company Detail</h4>
              <p className="m-0">{offer?.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Job Detail End */}
    {/* Footer Start */}
  
    {/* Footer End */}
    {/* Back to Top */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top"><i className="bi bi-arrow-up" /></a>
  </div>
</div>

  )
}

export default JobDetail
