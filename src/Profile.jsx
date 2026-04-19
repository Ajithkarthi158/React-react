import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const Profile = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
    <h1 className="Name">Ajithkumar K</h1>
        <h2>Automation Tester | React Developer</h2>
        <div className="card1">
        <h2>📌 About Me</h2>
        <p>
          I am a software professional with 7+ years of experience in automation
          testing using Selenium, Java, and API testing. I am currently focusing
          on React development and building modern web applications.
        </p>
      </div>
      <div className="card">
        <h2>🚀 Projects</h2>
        <ul>
          <li>Portfolio Website using React</li>
          <li>CRUD Application with Hooks</li>
          <li>Automation Framework using Selenium</li>
        </ul>
      </div>
      <div className="card">
        <h2>⚙️ Technical Skills</h2>
        <ul>
          <li>React.js, JavaScript, HTML, CSS</li>
          <li>Selenium, Cucumber, TestNG</li>
          <li>API Testing (Postman)</li>
          <li>Git, Jenkins, SQL</li>
        </ul>
      </div>

     
      <div className="card">
        <h2>💼 Experience</h2>
        <p>7+ Years in Automation Testing</p>
        <ul>
          <li>Worked on Selenium frameworks</li>
          <li>Automated test cases using Java</li>
          <li>Performed API testing and validation</li>
        </ul>
      </div>
    
    </>
    
  );
};

export default Profile;