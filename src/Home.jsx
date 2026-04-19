import { useEffect } from "react";


const Home = () => {
  useEffect(() => {
    console.log("Home Loaded");
  }, []);

  return <center> <> <div className="boxOne"> 
  <u><h1 className="welCome">Welcome to my portfolio</h1 ></u>
   </div> <br /><br />
   <img src ="https://blog.copyfol.io/_next/image?url=https:%2F%2Fcdn.sanity.io%2Fimages%2Fq3dpdl9z%2Fproduction%2Fa602064f5b44e7563d22a0ead5fc86a705cf2af3-1024x768.png%3Ffit%3Dmax%26auto%3Dformat&w=2048&q=75" className="myImage"/>
   <h3> A curated space where creativity meets technology and ideas transform into meaningful digital experiences. <br /><br />I am a passionate developer with a strong foundation in modern web technologies and a deep interest in building responsive, user-friendly, and scalable applications. With hands-on experience in React, JavaScript, HTML, and CSS, I strive to create clean, efficient, and visually appealing interfaces that enhance user interaction and deliver real value. My journey in software development has been driven by curiosity and a continuous desire to learn and improve. I enjoy solving complex problems, optimizing performance, and writing maintainable code that follows best practices. This portfolio showcases a collection of my projects, each reflecting my skills in front-end development, state management, API integration, and UI/UX design. From dynamic web applications to interactive user interfaces, every project demonstrates my ability to transform ideas into functional solutions. I also have experience working with tools like Git, Postman, and various testing frameworks, which help me ensure quality and reliability in my work. Beyond technical skills, I value collaboration, adaptability, and effective communication, which allow me to work efficiently in team environments. I am always eager to explore new technologies, take on challenging projects, and contribute to innovative solutions. This platform serves as a window into my professional journey, achievements, and aspirations. Thank you for visiting my portfolio, and I look forward to connecting and creating impactful digital experiences together.</h3>

</> </center>     };

export default Home;