import React, { useEffect, useState } from 'react'
import certification from '../services/certification'
import candidature from '../services/candidature'
import education from '../services/education'
import interview from '../services/interview'
import candidate from '../services/candidate'
import skill from '../services/skill'
import Swal from 'sweetalert2'
import experience from '../services/experience'
import api from '../services/api'

function Account() {
    const [profileData,setProfileData]=useState({
        firstName:'',
        lastName:'',
        email:'',
        adresse:'',
        experience:[],
        education:[],
        skill:[],
        certification:[],
        interview:[],
        candidature:[]
    })

    const user=localStorage.getItem('user')
    const parseUser=JSON.parse(user)
    const id =parseUser?._id

    const getInformation=async(id)=>{
        try {
            const response=await candidate.getCandidateId(id)
            console.log('info user',response.data.can)
            if (response.data.can)
            {
                setProfileData({
                    firstName:response.data.can.firstName ||'',
                    lastName:response.data.can.lastName ||'',
                    email:response.data.can.email ||'',
                    adresse:response.data.can.adresse ||'',
                    experience:response.data.can.experience ||'',
                    education:response.data.can.education ||'',
                    skill:response.data.can.skill ||'',
                    certification:response.data.can.certification ||'',
                    interview:response.data.can.interview ||'',
                    candidature:response.data.can.candidature ||''
                }
                

                )
            }
        } catch (error) {
            console.error(error)
            
        }
    
    }

        useEffect(()=>{
            getInformation(id)
        },[id])

     const[newSkill,setNewSkill]=useState({title:'',description:'',level:''})
     const[editingSkill,setEditingSkill]=useState(null)
     const[newCertification,setNewCertification]=useState({
        name:'',company:'',description:'',dateReception:''
     })


     const[editingCertificationn,setEditingCertifiaction]=useState(null)

     const [newExperience,setNewExperience]=useState(
        {
        title:'',company:'',description:'',dateStart:'',dateEnd:'',role:''

        }
     )
     const [editingExperience,setEditingExperience]=useState(null)
     const [newEducation,setNewEducation]=useState(
   {
    title:'',institution:'',dateReception:''
   }
     )

     const [editingEducation,setEditingEducation]=useState(null)


     const onChangeHandler=(e)=>{
        setProfileData({...profileData,[e.target.name]:e.target.value})
     }  
     // Fonctions pour ajouter les nouveaux éléments
     const addSkill=async ()=>{
         try {
            const response=await skill.addSkill({...newSkill,candidate:id})
            setProfileData({...profileData,skill:[...profileData.skill,response.data]})
            setNewSkill({
                title: '',description:'',level:'' });
      Swal.fire('Succès', 'Compétence ajoutée', 'success');
      getInformation(id)
            }
        
            catch (error) {
                Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }  
            
        } 
        
        const updateSkill=async () => {
            try {
                const response=await skill.updateSkill(editingSkill._id,newSkill)
                      // setProfileData({
      //   ...profileData,
      //   compétence: profileData.compétence.map(comp =>
      //     comp._id === editingSkill._id ? response.data : comp
      //   )
      // });
      getInformation(id)
      setEditingSkill(null)
      setNewSkill({
        title:'',description:'',level:''
    })
     Swal.fire('Succès', 'Compétence modifiée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la modification', 'error');
    }
           
        }
        const deltete = async (id) => {
    try {
      await skill.deleteSkill(id);
      setProfileData({
        ...profileData,
        skill: profileData.skill.filter(comp => comp._id !== id)
      });
      Swal.fire('Succès', 'Compétence supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
const updateCandidate = async (e) => {
    e.preventDefault();
    try {
      const response = await candidate.updateCandidate(id, profileData);
      console.log("les données ont été modifiées:", response.data);
      Swal.fire({
        icon: "success",
        title: "Succés",
        text: "Profil modifié",
        confirmButtonColor: "#28A745",
      });
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Erreur lors de la mise à jour",
        confirmButtonColor: "#DC3545",
      });
    }
  };
  const startEditingSkill = (e,comp) => {
    e.preventDefault()
  setEditingSkill(comp);
  setNewSkill({
    title: comp.title,
    description: comp.description,
    level: comp.level
  });
};
//certification
   const addCertification=async()=>{
        try {
        const response = await certification.addCertification({...newCertification, candidate:id});
      setProfileData({
        ...profileData,
        certification: [...profileData.certification, response.data]
      });
      setNewCertification({ 
              name:'',company:'',description:'',dateReception:''
 }
    );
      Swal.fire('Succès', 'Certification ajoutée', 'success');
         getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }
      }
        const updateCertification = async () => {
    try {
      const response = await certification.updateCertification(editingCertificationn._id, newCertification);
      // setProfileData({
      //   ...profileData,
      //   certification: profileData.certification.map(cert =>
      //     cert._id === editingCertification._id ? response.data : cert
      //   )
      // });
            getInformation(id)
      setEditingCertifiaction(null);
      setNewCertification({         name:'',company:'',description:'',dateReception:''
 });
      Swal.fire('Succès', 'Certification modifiée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la modification', 'error');
    }
  };
  const deleteCertification = async (id) => {
    try {
      await certification.deleteCertification(id);
      setProfileData({
        ...profileData,
        certification: profileData.certification.filter(cert => cert._id !== id)
      });
      Swal.fire('Succès', 'Certification supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
     const startEditingCertification = (e,cert) => {
    e.preventDefault()
  setEditingCertifiaction(cert);
  setNewCertification({
    name: cert.name,
    company: cert.company,
    description: cert.description,
    dateReception: cert.dateReception
  });
};

//experience
     const addExperience=async()=>{
        try {
        const response = await experience.addExperience({...newExperience, candidate:id});
      setProfileData({
        ...profileData,
        experience: [...profileData.experience, response.data]
      });
      setNewCertification({ 
        title:'',company:'',description:'',dateStart:'',dateEnd:'',role:''
 }
    );
      Swal.fire('Succès', 'Certification ajoutée', 'success');
         getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
    }
      }
        const updateExperience = async () => {
    try {
      const response = await experience.updateExperience(editingExperience._id, newExperience);
      // setProfileData({
      //   ...profileData,
      //   certification: profileData.certification.map(cert =>
      //     cert._id === editingCertification._id ? response.data : cert
      //   )
      // });
            getInformation(id)
      setEditingExperience(null);
      setNewExperience({   
        title:'',company:'',description:'',dateStart:'',dateEnd:'',role:''

 });
      Swal.fire('Succès', 'experience modifiée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la modification', 'error');
    }
  };
  const deleteExperience = async (id) => {
    try {
      await experience.deleteExperience(id);
      setProfileData({
        ...profileData,
        experience: profileData.experience.filter(exp => exp._id !== id)
      });
      Swal.fire('Succès', 'experience supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
     const startEditingExperience = (e,exp) => {
    e.preventDefault()
  setEditingExperience(exp);
  setNewExperience({
    title: exp.title,
    company: exp.company,
    description: exp.description,
    dateReception: exp.dateReception,
    dateEnd: exp.dateEnd,
    role: exp.role
  });
};
//education
   const addEducation=async()=>{
        try {
        const response = await api.addEducation({...newEducation, candidate:id});
      setProfileData({
        ...profileData,
        education: [...profileData.education, response.data]
      });
      setNewEducation({ 
    title:'',institution:'',dateReception:''
 }
    );
      Swal.fire('Succès', 'education ajoutée', 'success');
      getInformation(id)
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de l\'ajout', 'error');
      console.error(error)
    }
      }
        const updateEducation = async () => {
    try {
      const response = await education.updateEducation(editingEducation._id,  newEducation);
      // setProfileData({
      //   ...profileData,
      //   certification: profileData.certification.map(cert =>
      //     cert._id === editingCertification._id ? response.data : cert
      //   )
      // });
            getInformation(id)
      setEditingEducation(null);
      setNewEducation({  
    title:'',institution:'',dateReception:''
 });
      Swal.fire('Succès', 'education modifiée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la modification', 'error');
    }
  };
  const deleteEducation = async (id) => {
    try {
      await education.deleteEducation(id);
      setProfileData({
        ...profileData,
        education: profileData.education.filter(ed => ed._id !== id)
      });
      Swal.fire('Succès', 'education supprimée', 'success');
    } catch (error) {
      Swal.fire('Erreur', 'Erreur lors de la suppression', 'error');
    }
  };
     const starteditingEducation = (e,ed) => {
    e.preventDefault()
  setEditingEducation(ed);
  setNewEducation({
    title: ed.title,
    institution: ed.institution,
    dateReception: ed.dateReception
  });
};
  return (
    <div>
        <div className='container-fluid' style={{ backgroundColor: '#F8FFF8', minHeight: '100vh', padding: '20px 0' }}>
      <div className='card' style={{ maxWidth: "800px", margin: "auto", border: '1px solid #2E7D32', borderRadius: '10px' }}>
        <div className='card-body2' style={{ padding: "20px" }}>
          <h5
            className='card-title fw-semibold mb-4 text-center'
            style={{ fontSize: "24px", color: "#2E7D32", fontWeight: '600' }}>
            Profil Candidat
          </h5>
          <div className="mb-4">
            <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
              Informations Personnelles
            </h6>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Nom</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.firstName}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Prénom</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.lastName}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control"
                  value={profileData.email}
                  readOnly
                  style={{ backgroundColor: '#F5F5F5' }}
                />
              </div>
              
            </div>
            <div className="mb-3">
              <label className="form-label">Adresse</label>
              <input
                type="text"
                className="form-control"
                value={profileData.adresse}
                readOnly
                style={{ backgroundColor: '#F5F5F5' }}
              />
            </div>
          </div>
<form
 onSubmit={updateCandidate} 
>
          
 {/* Affichage des compétences avec boutons d'édition */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Compétences
              </h6>
              {profileData.skill.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Compétence</th>
                        <th>description</th>
                        <th>Niveau</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.skill?.map((comp, index) => (
                        <tr key={index}>
                          <td>{comp.title}</td>
                          <td>{comp.description}</td>
                          <td>{comp.level}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingSkill(e,comp)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deltete(comp._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune compétence enregistrée</p>
              )}
            </div>
            {/* Formulaire d'édition/ajout de compétence */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingSkill ? 'Modifier une Compétence' : 'Ajouter une Compétence'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom de la compétence</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newSkill.title}
                    onChange={(e) => setNewSkill({...newSkill, title: e.target.value})}
                  />
                </div>
                 <div className="col-md-6 mb-3">
                  <label className="form-label">description de la compétence</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newSkill.description}
                    onChange={(e) => setNewSkill({...newSkill, description: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Niveau</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newSkill.level}
                    onChange={(e) => setNewSkill({...newSkill, level: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editingSkill ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateSkill}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                    //  onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addSkill}
                  >
                    Ajouter Compétence
                  </button>
                )}
              </div>
            </div>

           

{/* Affichage des certifications avec boutons d'édition */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Certifications
              </h6>
              {profileData?.certification?.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>company</th>
                        <th>description</th>
                        <th>Date d'obtention</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.certification?.map((cert, index) => (
                        <tr key={index}>
                          <td>{cert.company}</td>
                          <td>{cert.description}</td>
                          <td>{cert.dateReception}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingCertification(e,cert)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteCertification(cert._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune certification enregistrée</p>
              )}
            </div> 
            {/* Formulaire d'édition/ajout de certification */}
      <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingCertificationn ? 'Modifier une Certification' : 'Ajouter une Certification'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.name}
                    onChange={(e) => setNewCertification({...newCertification, name: e.target.value})}
                  />
                </div>
                   <div className="col-md-6 mb-3">
                  <label className="form-label">company de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.company}
                    onChange={(e) => setNewCertification({...newCertification, company: e.target.value})}
                  />
                </div>
                   <div className="col-md-6 mb-3">
                  <label className="form-label">description de la certification</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCertification.description}
                    onChange={(e) => setNewCertification({...newCertification, description: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date d'obtention</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newCertification.dateReception}
                    onChange={(e) => setNewCertification({...newCertification, dateReception: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editingCertificationn ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateCertification}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                    //  onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addCertification}
                  >
                    Ajouter Certification
                  </button>
                )}
              </div>
            </div>
 
{/* Affichage des educations avec boutons d'édition */}
           <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Formations
              </h6>
              {profileData.education.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Formation</th>
                        <th>Date</th>
                        <th>Organisme</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.education?.map((ed, index) => (
                        <tr key={index}>
                          <td>{ed.title}</td>
                          <td>{ed.dateReception}</td>
                          <td>{ed.institution}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => starteditingEducation(e,ed)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteEducation(ed._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune formation enregistrée</p>
              )}
            </div> 
            {/* Formulaire d'édition/ajout de education */}
           <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingEducation ? 'Modifier une Formation' : 'Ajouter une Formation'}
              </h6>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Nom de la formation</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newEducation.title}
                    onChange={(e) => setNewEducation({...newEducation, title: e.target.value})}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Date d'obtention</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newEducation.dateReception}
                    onChange={(e) => setNewEducation({...newEducation, dateReception: e.target.value})}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Organisme</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newEducation.institution}
                    onChange={(e) => setNewEducation({...newEducation, institution: e.target.value})}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between">
                {editingEducation ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateEducation}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                     // onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addEducation}
                  >
                    Ajouter Formation
                  </button>
                )}
              </div>
            </div> 
{/* Affichage des expériences avec boutons d'édition */}
            <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                Mes Expériences
              </h6>
              {profileData?.experience?.length > 0 ? (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Expérience</th>
                        <th>Entreprise</th>
                        <th>Période</th>
                        <th>Description</th>
                        <th>role</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profileData?.experience?.map((exp, index) => (
                        <tr key={index}>
                          <td>{exp.title}</td>
                          <td>{exp.company}</td>
                          <td>{exp.dateStart-exp.dateEnd}</td>
                          <td>{exp.description}</td>
                          <td>{exp.role}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={(e) => startEditingExperience(e,exp)}
                            >
                              Modifier
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => deleteExperience(exp._id)}
                            >
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Aucune expérience enregistrée</p>
              )}
            </div> 
            {/* Formulaire d'édition/ajout d'expérience */}
         <div className="mb-4">
              <h6 style={{ color: '#2E7D32', borderBottom: '1px solid #81C784', paddingBottom: '5px' }}>
                {editingExperience ? 'Modifier une Expérience' : 'Ajouter une Expérience'}
              </h6>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nom de l'expérience</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newExperience.title}
                    onChange={(e) => setNewExperience({...newExperience, title: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Entreprise</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newExperience.company}
                    onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date de début</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newExperience.dateStart}
                    onChange={(e) => setNewExperience({...newExperience, dateStart: e.target.value})}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date de fin</label>
                  <input
                    type="date"
                    className="form-control"
                    value={newExperience.dateEnd}
                    onChange={(e) => setNewExperience({...newExperience, dateEnd: e.target.value})}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  value={newExperience.description}
                  onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">role</label>
                <textarea
                  className="form-control"
                  value={newExperience.role}
                  onChange={(e) => setNewExperience({...newExperience, role: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="d-flex justify-content-between">
                {editingExperience ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={updateExperience}
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                    //  onClick={cancelEditing}
                    >
                      Annuler
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={addExperience}
                  >
                    Ajouter Expérience
                  </button>
                )}
              </div>
            </div> 
            <button
              type='submit'
              className='btn w-100'
              style={{
                fontSize: '16px',
                padding: '12px',
                backgroundColor: '#4CAF50',
                borderColor: '#4CAF50',
                color: 'white',
                fontWeight: '600',
                borderRadius: '8px',
                marginTop: '15px',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#388E3C'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
            >
              Modifier Profil
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Account
