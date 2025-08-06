export const Contact = () => {
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
    alert("Your message has been sent successfully!");
  };
  return (
    <section className='section-contact'>
      <h2 className='container-title'>Contact us</h2>
      <div className="contact-wrapper container">
      <form action={handleFormSubmit}>
          <input
            type='text'
            required
            autoComplete="off"
            placeholder="Enter Your Name"
            name="username"
            className="form-control"
          />
        <input
          type='email'
          required
          autoComplete="off"
          placeholder="Enter Your Email"
          name="email"
          className="form-control"
        />
        <textarea
          rows="10"
          required
          autoComplete="off"
          placeholder="Enter Your Message"
          name="message"
          className="form-control"
        ></textarea>
        <button type='submit' value="send">Send Message</button>
      

      </form>
      </div>
    </section>
  )
}
