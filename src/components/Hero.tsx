import React from "react";

interface HeroProps {
  intro_title: string;
  title: string;
  description: string;
  height: number;
  isButton: boolean;
  alignment?: string;
}

function Hero({
  intro_title,
  title,
  description,
  height,
  isButton,
  alignment = "center",
}: HeroProps) {
  return (
    <>
      <section className="section-1">
        <div
          className="hero d-flex"
          style={{ height: `${height}px`, alignItems: `${alignment}` }}
        >
          <div className="container-fluid">
            <div style={{ textAlign: `center` }}>
              <span>{intro_title}</span>
              <h1>{title}</h1>
              <p>{description}</p>
              {isButton && (
                <div className="mt-3">
                  <a className="btn btn-primary large">Contact now</a>
                  <a className="btn btn-secondary ms-2 large">View projects</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
