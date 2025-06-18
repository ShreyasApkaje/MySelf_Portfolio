
import resume from "/public/images/resume.pdf";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-cyan mb-10">About Me</h2>
      <p>
       Hi, I’m Shreyas Apkaje, a passionate Frontend Developer and Full-Stack Enthusiast dedicated to building dynamic and user-centric web applications. I hold a Bachelor’s degree in Computer Applications (BCCA) from Dr. Ambedkar College, Nagpur and am currently pursuing my Master’s in Computer Applications (MCA) at GH Raisoni College, Nagpur.
To strengthen my technical expertise, I successfully completed Java Full-Stack Development training at ARC Technologies, where I gained in-depth knowledge of backend technologies, API integrations, and enterprise-level application development. During my internship at Vigo Technoworld Pvt. Ltd., I focused on frontend development, UI/UX optimization, and implementing responsive designs using modern frameworks.

      </p>
      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
       <a
        href={resume.pdf}
        download="resume.pdf"
    
      >
        My Resume
      </a>

      </button>
    </div>
    
  );
};

export default AboutMeText;
