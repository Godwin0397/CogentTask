import React, { useState } from "react";

const caseStudies = [
  {
    id: 1,
    title: "Increase activation by 42%",
    client: "Acme Corp",
    industry: "Fintech",
    url: "/downloads/acme-case.pdf",
  },
  {
    id: 2,
    title: "Reduce churn by 18%",
    client: "Shoply",
    industry: "SaaS - eCommerce",
    url: "/downloads/shoply-case.pdf",
  },
  {
    id: 3,
    title: "Scale onboarding to 10k users",
    client: "Healthify",
    industry: "HealthTech",
    url: "/downloads/healthify-case.pdf",
  },
];

function CaseStudies() {
  return (
    <section className="container my-5">
      <h2 className="mb-4 text-center">Case Studies</h2>
      <div className="row g-4">
        {caseStudies.map((cs, idx) => (
          <div className="col-md-6" key={idx}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h3 className="h5">{cs.title}</h3>
                <p className="text-muted mb-2">
                  Client: {cs.client} | Industry: {cs.industry}
                </p>
                <a href={cs.link} className="btn btn-outline-primary btn-sm">
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CaseStudies;
