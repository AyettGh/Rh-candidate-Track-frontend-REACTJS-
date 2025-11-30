import React, { useEffect, useState } from 'react';
import interview from '../services/interview';
import { Link } from 'react-router-dom';

function InterviewList() {
  const [entretien, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const candidateData = JSON.parse(localStorage.getItem('user'));
  const candidateId = candidateData?._id;

  const fetchevents = async () => {
    try {
      const response = await interview.getInterviewByCandidateId(candidateId);
      setEvents(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchevents();
  }, [candidateId]);

  const filteredInterviews = entretien.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  if (loading) {
    return (
      <div className="container-xxl py-5">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5">Mes Entretiens</h1>
        {filteredInterviews.length === 0 ? (
          <div className="text-center py-5">
            <h4>Vous n'avez pas d'entretiens programmés</h4>
            <p className="text-muted">Vous serez notifié lorsqu'un entretien sera planifié pour vous</p>
            <Link className="btn btn-primary mt-3" to="/candidatePostulation">
              Voir mes candidatures
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {filteredInterviews.map((entretien) => (
              <div key={entretien._id} className="col-md-6">
                <div className="card mb-4 shadow-sm">
                  <div className="card-body">
                    <div className="mb-3">
                      <i className="fas fa-calendar-day text-primary me-2" />
                      <strong>Début:</strong>{' '}
                      {new Date(entretien.dateDebut).toLocaleString()}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-calendar-check text-primary me-2" />
                      <strong>Fin:</strong>{' '}
                      {new Date(entretien.dateFin).toLocaleString()}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-map-marker-alt text-primary me-2" />
                      <strong>Lieu:</strong>{' '}
                      {entretien.type === 'presentiel'
                        ? entretien.details?.lieu || 'À confirmer'
                        : `Virtuel - ${entretien.details?.meetingLink || 'Lien à venir'}`}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-sticky-note text-primary me-2" />
                      <strong>Notes:</strong>{' '}
                      {entretien.details?.notes || 'Aucune note'}
                    </div>
                    <div className="mb-3">
                      <i className="fas fa-info-circle text-primary me-2" />
                      <strong>Statut:</strong>{' '}
                      <span
                        className={`badge ${
                          entretien.resultat === 'confirmé'
                            ? 'bg-success'
                            : entretien.resultat === 'annulé'
                            ? 'bg-danger'
                            : 'bg-warning'
                        }`}
                      >
                        {entretien.resultat || 'En attente'}
                      </span>
                    </div>

                    {entretien.type === 'en_ligne' && entretien.details?.meetingLink && (
                      <div className="mt-3">
                        <a
                          href={entretien.details.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-success"
                        >
                          <i className="fas fa-video me-2"></i>
                          Rejoindre la réunion
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default InterviewList;
