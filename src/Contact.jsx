import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <h1 className="Contact">  Contact </h1>
      <h2 className="Email">📧 Email <h3>Ajith123@stackly.com</h3></h2>
      <h2 className="Phone">📧 Phone <h3>9876587654</h3></h2>
      <h2 className="Location">📧 Location <h3>Chennai</h3></h2>


      <img className="contactImg" src="https://static.vecteezy.com/system/resources/previews/041/761/097/original/personal-portfolio-illustration-with-profile-data-resume-or-self-improvement-to-attract-clients-and-employers-in-flat-cartoon-background-vector.jpg" alt="" />
    </div>
  );
};

export default Contact;