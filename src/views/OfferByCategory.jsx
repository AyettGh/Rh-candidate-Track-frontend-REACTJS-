import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';


function OfferByCategory() { 
  const { id } = useParams();
  const [offer, setOffer] = useState([]);

  const fetchCategoryOffers = async () => {
    try {
      const response = await api.GetCategoryById(id);
      setOffer(response.data.offer); 
      console.log("offer list by category", response.data.offer);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategoryOffers();
  }, [id]);
  return (
        <div>
  <div className="container-xxl bg-white p-0">
   
    {/* Navbar Start */}
   
    {/* Navbar End */}
    {/* Header End */}
    <div className="container-xxl py-5 bg-dark page-header mb-5">
      <div className="container my-5 pt-5 pb-4">
        <h1 className="display-3 text-white mb-3 animated slideInDown">Job List</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb text-uppercase">
            <li className="breadcrumb-item"><a href="#">Home</a></li>
            <li className="breadcrumb-item"><a href="#">Pages</a></li>
            <li className="breadcrumb-item text-white active" aria-current="page">Job List by category</li>
          </ol>
        </nav>
      </div>
    </div>
    {/* Header End */}
    {/* Jobs Start */}
    <div className="container-xxl py-5">
      <div className="container">
        <h1 className="text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">Job Listing</h1>
        <div className="tab-class text-center wow fadeInUp" data-wow-delay="0.3s">
        
            <div className="tab-content">
            <div id="tab-1" className="tab-pane fade show p-0 active">
              {offer ? (
offer.map((offer)=>(
    <div className="job-item p-4 mb-4" key={offer._id}>
                <div className="row g-4">
                  <div className="col-sm-12 col-md-8 d-flex align-items-center">
                    <img className="flex-shrink-0 img-fluid border rounded" src="img/com-logo-1.jpg" alt style={{width: 80, height: 80}} />
                    <Link to={`/job-detail/${offer._id}`}  className="text-start ps-4">
                      <h5 className="mb-3">{offer?.title} </h5>
                      <span className="text-truncate me-3"><i className="fa fa-map-marker-alt text-primary me-2" />{offer?.localisation}</span>
                      <span className="text-truncate me-3"><i className="far fa-clock text-primary me-2" />  {offer?.category?.name}</span>
                      <span className="text-truncate me-0"><i className="far fa-money-bill-alt text-primary me-2" />{offer?.salary}</span>
                    </Link>
                  </div>
                  <div className="col-sm-12 col-md-4 d-flex flex-column align-items-start align-items-md-end justify-content-center">
                    <div className="d-flex mb-3">
                      <a className="btn btn-light btn-square me-3" href><i className="far fa-heart text-primary" /></a>
                      <a className="btn btn-primary" href>Apply Now</a>
                    </div>
                    <small className="text-truncate"><i className="far fa-calendar-alt text-primary me-2" />{offer?.dateFin}</small>
                  </div>
                </div>
              </div>
))


              ):(<p> no data found</p>)}
          
           
              <a className="btn btn-primary py-3 px-5" href>Browse More Jobs</a>
            </div>
           
            
          </div>
        </div>
      </div>
    </div>
    {/* Jobs End */}
    {/* Footer Start */}
   
    {/* Footer End */}
    {/* Back to Top */}
    <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top"><i className="bi bi-arrow-up" /></a>
  </div>
</div>
  )
}

export default OfferByCategory
