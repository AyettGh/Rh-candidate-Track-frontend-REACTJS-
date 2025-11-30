import React, { useEffect, useState } from 'react'
import candidature from '../services/candidature'
import { FaCheck } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function CandidateList() {
  const [appliedJobs, setAppliedJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  const candidateData = JSON.parse(localStorage.getItem('user'))
  const candidateId = candidateData?._id

  const fetchAppliedJobs = async () => {
    try {
      const response = await candidature.getCandidatureByCandidateId(candidateId)
      const candidateApplication = response.data
      console.log('candidature ' ,response.data )
      setAppliedJobs(candidateApplication)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAppliedJobs()
  }, [candidateId])

  // 💡 Pour filtrer les candidatures selon l’état, à activer plus tard :
  const filteredJobs = appliedJobs.filter(app => {
    if (filter === 'all') return true
    return app.status === filter
  })

  return (
  <div>
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
            Mes candidatures
          </h1>
          <div className="tab-class text-center wow fadeInUp" data-wow-delay="0.3s">
            <ul className="nav nav-pills d-inline-flex justify-content-center border-bottom mb-5">
              <li className="nav-item">
                <button
                  className={`d-flex align-items-center text-start mx-3 ms-0 pb-3 ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  <h6 className="mt-n1 mb-0">Toutes</h6>
                </button>
              </li>
            </ul>
            <div className="tab-content">
              <div className="tab-pane fade show p-0 active">
                {appliedJobs.length === 0 ? (
                  <div className="text-center py-5">
                    <h4>Vous n'avez postulé à aucune offer</h4>
                    <p className="text-muted">Commencez à explorer les offers disponibles</p>
                    <Link className="btn btn-primary mt-3" to="/offer">
                      Voir les offers disponibles
                    </Link>
                  </div>
                ) : (
                  appliedJobs.map((application) => (
                    <div key={application._id} className="job-item p-4 mb-4">
                      <div className="row g-4">
                        <div className="col-sm-12 col-md-8 d-flex align-items-center">
                          <img
                            className="flex-shrink-0 img-fluid border rounded"
                            src={`http://localhost:3000/file/${application?.offer?.recruter?.file}` || "img/com-logo-1.jpg"}
                            alt="Company logo"
                            style={{ width: 80, height: 80 }}
                          />
                          <div className="text-start ps-4">
                            <h5 className="mb-3">{application.offer?.title || 'Titre non disponible'}</h5>
                            <span className="text-truncate me-3">
                              <i className="fa fa-map-marker-alt text-primary me-2" />
                              {application.offer?.localisation || 'Localisation non disponible'}
                            </span>
                            <span className="text-truncate me-3">
                              <i className="far fa-user text-primary me-2" />
                              {application.offer?.recruter?.firstName || 'N/A  '}
                            </span>
                            <span className="text-truncate me-0">
                              <i className="far fa-money-bill-alt text-primary me-2" />
                              {application.offer?.salary || 'Salaire non disponible'}
                            </span>
                          </div>
                        </div>
                        <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                          <div className="d-flex mb-3">
                            <span className={`badge ${
                              application.status === 'accepté' ? 'bg-success' :
                              application.status === 'refusé' ? 'bg-danger' : 'bg-warning'
                            } me-3`}>
                              {application.status || 'En cours'}
                            </span>
                          </div>
                          <small className="text-truncate">
                            <i className="far fa-calendar-alt text-primary me-2" />
                            Postulé le: {new Date(application.createdAt).toLocaleDateString()}
                          </small>
                          {/* Bouton de suppression */}
                          <button
                            className="btn btn-danger btn-sm mt-2"
                           // onClick={() => handleDeleteApplication(application._id)}
                            disabled={application.status === 'accepté' || application.status === 'refusé'}
                            title={application.status === 'accepté' || application.status === 'refusé' ?
                              "Impossible de supprimer une candidature acceptée ou refusée" : ""}
                          >
                            <i className="fas fa-trash-alt me-1"></i>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CandidateList
