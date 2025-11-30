import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
const Carousel = () => {
  // Configuration du carousel
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: true,
    fade: true,
    cssEase: 'linear'
  };
  // Données du carousel
  const slides = [
    {
      id: 1,
      image: 'img/carousel-1.jpg',
      title: 'Find The Perfect Job That You Deserved',
      description: 'Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.',
      primaryBtn: 'Search A Job',
      secondaryBtn: 'Find A Talent'
    },
    {
      id: 2,
      image: 'img/carousel-2.jpg',
      title: 'Find The Best Startup Job That Fit You',
      description: 'Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum ipsum et diam justo clita et kasd rebum sea elitr.',
      primaryBtn: 'Search A Job',
      secondaryBtn: 'Find A Talent'
    }
  ];
  return (
    <div className="container-fluid p-0 mb-5">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div key={slide.id} className="position-relative">
            <img
              className="img-fluid w-100"
              src={slide.image}
              alt={`Slide ${slide.id}`}
              style={{ height: '600px', objectFit: 'cover' }}
            />
            <div
              className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center"
              style={{ background: 'rgba(43, 57, 64, .5)' }}
            >
              <div className="container">
                <div className="row justify-content-start">
                  <div className="col-10 col-lg-8">
                    <h1 className="display-3 text-white mb-4 animate__animated animate__fadeInDown">
                      {slide.title}
                    </h1>
                    <p className="fs-5 fw-medium text-white mb-4 pb-2 animate__animated animate__fadeInUp">
                      {slide.description}
                    </p>
                    <div className="d-flex gap-3">
                      <a
                        href="#"
                        className="btn btn-primary py-md-3 px-md-5 animate__animated animate__fadeInLeft"
                        style={{ minWidth: '150px' }}
                      >
                        {slide.primaryBtn}
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-light py-md-3 px-md-5 animate__animated animate__fadeInRight"
                        style={{ minWidth: '150px' }}
                      >
                        {slide.secondaryBtn}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};
export default Carousel ;