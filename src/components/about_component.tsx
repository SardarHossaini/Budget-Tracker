import AboutImage from "../assets/images/home-essentials.jpg";

function AboutComponent() {
  return (
    <>
      <section className="section-2 py-5">
        <div className="container py-5">
          <div className="row">
            <div className="col-md-6">
              <img src={AboutImage} alt="about image" className="w-100" />
            </div>
            <div className="col-md-6 pt-4 pl-4 d-flex justify-content-center flex-column">
              <span>About us</span>
              <h2>Crafting structures that last a lifetime</h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ab
                iste dolorum qui placeat nulla sit ratione exercitationem
                accusantium illum sed soluta, tenetur, eligendi, autem obcaecati
                natus voluptas odio harum ad.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi,
                officiis! Mollitia, quasi doloremque. Nostrum tenetur sequi
                veniam ullam molestia
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutComponent;
