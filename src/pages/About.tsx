import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import AboutComponent from "../components/about_component";
import person1 from "../assets/images/avatar-1.jpg";
import person2 from "../assets/images/avatar-2.jpg";
import person3 from "../assets/images/avatar-3.jpg";

function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero
          intro_title="Quality Integity Value."
          title="About Us"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Repudiandae cum eius ut ullam molestias similique, ratione eum accusamus aliquam
                  facilis commodi corrupti"
          isButton={false}
          alignment="center"
          height={300}
        />

        {/* About Section */}
        <AboutComponent />

        {/* Testimonial section */}
        <section className="section-4 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span>Team</span>
              <h2>Our Team</h2>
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
      </main>
      <Footer />
    </>
  );
}

export default About;
