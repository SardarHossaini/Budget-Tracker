import "bootstrap/dist/css/bootstrap.min.css";

import ServiceImage from "../assets/images/home-essentials4.jpg";
import ProjectImage from "../assets/images/home-essentials2.jpg";
import Icon1 from "../assets/images/f2.svg";
import Icon2 from "../assets/images/f3.svg";
import Icon3 from "../assets/images/f5.svg";
import person1 from "../assets/images/avatar-1.jpg";
import person2 from "../assets/images/avatar-2.jpg";
import person3 from "../assets/images/avatar-3.jpg";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import AboutComponent from "../components/about_component";

function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero section */}
        <Hero
          intro_title="Welcome to Amazing Contructions"
          title="Crafting dream with precision and excellence."
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Repudiandae cum eius ut ullam molestias similique, ratione eum accusamus aliquam
                  facilis commodi corrupti"
          isButton={true}
          alignment="center"
          height={740}
        />

        {/* About section */}
        <AboutComponent />

        {/* Our services section */}
        <section className="section-3 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Our services</span>
              <h2>Our construction services</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
        </section>

        {/* Why chooes us section */}
        <section className="section-4 py-5">
          <div className="container py-5">
            <div className="section-header text-center">
              <span>Why chooes us</span>
              <h2>Discover our wide variety of projects</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="row pt-4">
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon1} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon2} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon3} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our projects section */}
        <section className="section-3 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Our projects</span>
              <h2>Discover our diverse range of projects</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="row">
              <div className="col-md-3 col-lg-3">
                <div className="item">
                  <div className="service-image">
                    <img
                      src={ProjectImage}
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                      src={ProjectImage}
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                      src={ProjectImage}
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
                      src={ProjectImage}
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
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Assumenda perferendis cumque vero porro a ut vel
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
        </section>

        {/* Testimonial section */}
        <section className="section-4 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Testimonials</span>
              <h2>What people are saying about us</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="row pt-4">
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img
                      src={person1}
                      alt=""
                      className="w-100"
                      height="350px"
                    />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img
                      src={person2}
                      alt=""
                      className="w-100"
                      height="350px"
                    />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img
                      src={person3}
                      alt=""
                      className="w-100"
                      height="350px"
                    />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Specialty Construction</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Assumenda perferendis cumque vero porro a ut vel
                      molestiae.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blogs section */}
        <section className="section-6 py-5 bg-light">
          <div className="container">
            <div className="section-header text-center">
              <span>Blogs & News</span>
              <h2>Article & blog posts</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="row">
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <div className="card-img-top">
                    <img src={ServiceImage} className="w-100" />
                  </div>
                  <div className="card-body p-4">
                    <div>
                      <a href="#" className="title">
                        Dummy blog title
                      </a>
                    </div>
                    <a href="#" className="btn btn-primary small">
                      Read more
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <div className="card-img-top">
                    <img src={ServiceImage} className="w-100" />
                  </div>
                  <div className="card-body p-4">
                    <div>
                      <a href="#" className="title">
                        Dummy blog title
                      </a>
                    </div>
                    <a href="#" className="btn btn-primary small">
                      Read more
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0">
                  <div className="card-img-top">
                    <img src={ServiceImage} className="w-100" />
                  </div>
                  <div className="card-body p-4">
                    <div>
                      <a href="#" className="title">
                        Dummy blog title
                      </a>
                    </div>
                    <a href="#" className="btn btn-primary small">
                      Read more
                    </a>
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

export default Home;
