function ContactForm() {
  return (
    <div className="section" style={{background:"#f1f5f9"}}>
      <h1 style={{textAlign:"center"}}>Get In Touch</h1>

      <form style={{maxWidth:"600px", margin:"40px auto"}}>
        <input type="text" placeholder="Full Name" className="input" required />
        <input type="email" placeholder="Email" className="input" required />
        <input type="text" placeholder="Subject" className="input" required />
        <textarea placeholder="Message" className="input" required />

        <br />
        <button className="btn-primary">Send Message</button>
      </form>
    </div>
  );
}

export default ContactForm;