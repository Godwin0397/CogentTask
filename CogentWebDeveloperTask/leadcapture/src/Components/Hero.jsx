import React, { useState } from "react";

function Hero() {
 return (
  <section
    className="bg-dark text-white py-5 text-center"
    style={{ width: "100vw", marginLeft: 0 }}
  >
    <h1 className="display-5 fw-bold">Grow Your SaaS with Us</h1>
    <p className="lead mb-4">
      Convert more leads and showcase your case studies with modern design.
    </p>
    <button className="btn btn-info btn-lg">Book a Demo</button>
  </section>
);

}

export default Hero;
