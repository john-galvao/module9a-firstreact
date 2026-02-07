function ContactCard({ email, phone }) {
  return (
    <div style={{
      maxWidth: "400px",
      margin: "10px auto",
      padding: "16px",
      borderRadius: "10px",
      border: "1px solid #000000",
      textAlign: "center"
    }}>
      <h3>Contact</h3>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
    </div>
  );
}

export default ContactCard;