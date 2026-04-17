import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Contact</h2>
      <input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}</p>
    </div>
  );
};

export default Contact;