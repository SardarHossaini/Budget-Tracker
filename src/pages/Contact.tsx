import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";

function Contact() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero
          intro_title="Quality Integity Value."
          title="Contact Us"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit.
                          Repudiandae cum eius ut ullam molestias similique, ratione eum accusamus aliquam
                          facilis commodi corrupti"
          isButton={false}
          alignment="center"
          height={300}
        />

        {/* contact form section */}
        <section className="section-9 py-5">
          <div className="container">
            <div className="section-header text-center">
              <span></span>
              <h2>Contact Us</h2>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Eligendi accusantium consequuntur.
              </p>
            </div>
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0">
                  <div className="card-body p-4">
                    <h3>Call Us</h3>
                    <div>
                      <a href="#">+93774027496</a>
                    </div>
                    <div>
                      <a href="#">+93782148885</a>
                    </div>

                    <h3 className="mt-4">You can write us</h3>
                    <div>
                      <a href="#">info@hossaini.com</a>
                    </div>
                    <div>
                      <a href="#">sardarhossaini2022@gmail.com</a>
                    </div>

                    <h3 className="mt-4">Address:</h3>
                    <div>
                      <a href="#">Kabul, Afghanistan</a>
                    </div>
                    <div>
                      <a href="#">Kabul, Afghanistan</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-9">
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <form
                      action="http://127.0.0.1:8000/api/contact"
                      method="POST"
                    >
                      <div className="row">
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Ali Ahmadi"
                            name="name"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Email
                          </label>
                          <input
                            type="email"
                            name="email"
                            className="form-control form-control-lg"
                            placeholder="example@gmail.com"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Password
                          </label>
                          <input
                            type="password"
                            name="password"
                            className="form-control form-control-lg"
                            placeholder="example@gmail.com"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Phone
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="070000000"
                          />
                        </div>
                        <div className="col-md-6">
                          <label htmlFor="" className="form-label">
                            Subject
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="subject"
                          />
                        </div>
                        <div className="col-md-12">
                          <label htmlFor="" className="form-label">
                            Message
                          </label>
                          <textarea
                            className="form-control form-control-lg"
                            rows={5}
                          ></textarea>
                        </div>
                      </div>
                      <button className="btn btn-primary large mt-3">
                        Submit
                      </button>
                    </form>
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

export default Contact;
