function Home() {
  return (
    <>
      <div className="section" style={{background: "linear-gradient(135deg,#0f172a,#1e293b)", color: "white", textAlign: "center"}}>
        <h1 style={{fontSize: "48px", marginBottom: "20px"}}>
          Your Trusted Technology Partner for Innovation & Impact
        </h1>

        <p style={{maxWidth: "800px", margin: "auto", fontSize: "18px"}}>
          WebApex 360 empowers businesses with innovative IT solutions and elite staffing services.
          We help organizations scale faster, innovate smarter, and compete globally.
        </p>

        <br />
        <button className="btn-primary">Explore Our Services</button>
      </div>

      <div className="section">
        <h2 style={{textAlign: "center", marginBottom: "40px"}}>Why WebApex 360?</h2>

        <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "20px"}}>
          <div className="card">
            <h3>10+ Years Experience</h3>
            <p>Delivering scalable enterprise solutions globally.</p>
          </div>

          <div className="card">
            <h3>Top Tech Experts</h3>
            <p>Highly skilled engineers & consultants.</p>
          </div>

          <div className="card">
            <h3>Global Clients</h3>
            <p>Serving Healthcare, Finance, E-commerce & more.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;