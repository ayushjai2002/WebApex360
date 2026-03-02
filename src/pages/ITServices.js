function ITServices() {
  const services = [
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "Cloud Solutions",
    "Cybersecurity",
    "IT Consulting",
    "Database Management",
    "IT Support & Maintenance"
  ];

  return (
    <div className="section">
      <h1 style={{textAlign:"center", marginBottom:"50px"}}>Our IT Services</h1>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
        gap:"25px"
      }}>
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h3>{service}</h3>
            <p>Enterprise-grade scalable solution tailored for your business.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ITServices;