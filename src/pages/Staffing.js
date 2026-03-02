function Staffing() {
  return (
    <div className="section">
      <h1 style={{textAlign:"center", marginBottom:"40px"}}>
        Staffing & Talent Solutions
      </h1>

      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:"20px"}}>
        <div className="card">
          <h3>Access to Top Talent</h3>
          <p>Elite engineers, designers & product leaders.</p>
        </div>

        <div className="card">
          <h3>Flexible Scaling</h3>
          <p>Contract, Direct Hire & Contract-to-Hire models.</p>
        </div>

        <div className="card">
          <h3>30-Day Guarantee</h3>
          <p>Free replacement if expectations aren’t met.</p>
        </div>
      </div>
    </div>
  );
}

export default Staffing;