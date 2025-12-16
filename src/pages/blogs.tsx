import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import "bootstrap/dist/css/bootstrap.min.css";

import ServiceImage from "../assets/images/home-essentials4.jpg";

function Blogs() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero
          intro_title="Quality Integity Value."
          title="Our Blogs"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                          Repudiandae cum eius ut ullam molestias similique, ratione eum accusamus aliquam
                          facilis commodi corrupti"
          isButton={false}
          alignment="center"
          height={300}
        />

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

export default Blogs;
