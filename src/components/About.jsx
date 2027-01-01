import "../CSS/about.css";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Quick Task Creation",
      description:
        "Add new todos in seconds with a clean, distraction-free input bar.",
    },
    {
      title: "Instant Progress Tracking",
      description:
        "Check off completed tasks anytime and keep your daily focus clear.",
    },
    {
      title: "Edit & Delete Control",
      description:
        "Update task text on the fly or remove finished items with one click.",
    },
    {
      title: "Auto-Saved Locally",
      description:
        "Your tasks stay safely stored in your browser—no account or sign-up needed.",
    },
  ];

  return (
    <div className="aboutPage">
      <h1>About iTask</h1>
      <p className="about-intro">
        Welcome to iTask, your ultimate task management solution. Stay
        organized, boost productivity, and achieve your goals with ease—right
        from your browser.
      </p>

      <div className="about-features">
        {features.map((item, index) => (
          <div className="about-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="about-cta">
        <p>Ready to organize your day?</p>
        <button className="startBtn" onClick={() => navigate("/")}>
          Go to My Tasks
        </button>
      </div>
    </div>
  );
};

export default About;
