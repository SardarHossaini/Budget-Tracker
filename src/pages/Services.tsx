import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ServiceImage from "../assets/images/home-essentials4.jpg";

function Services() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero
          intro_title="Quality Integity Value."
          title="Our Services"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Repudiandae cum eius ut ullam molestias similique, ratione eum accusamus aliquam
                  facilis commodi corrupti"
          isButton={false}
          alignment="center"
          height={300}
        />

        {/* Our services section */}
        <section className="section-3 py-5">
          <div className="container-fluid">
            <div className="section-header text-center">
              <span>Our services</span>
              <h2>Our construction services</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="container">
              <div className="row">
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-lg-3">
                  <div className="item">
                    <div className="service-image">
                      <img
                        src={ServiceImage}
                        className="w-100"
                        alt="service-image"
                      />
                    </div>
                    <div className="service-body">
                      <div className="service-title">
                        <h3>Specialty Construction</h3>
                      </div>
                      <div className="service-content">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Assumenda perferendis cumque vero porro a ut vel
                          molestiae.
                        </p>
                      </div>
                      <a href="#" className="btn btn-primary small">
                        Read more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Services;
