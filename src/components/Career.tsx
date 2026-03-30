import "./styles/Career.css";

const careerItems = [
  {
    role: "Bachelor of Commerce (BCom)",
    company: "Markaz Arts & Science College",
    year: "2022 - 2025",
    summary:
      "Built a strong foundation in commerce and accounting while improving communication, teamwork, and execution through academic projects and NSS activities.",
  },
  {
    role: "Advanced Prompt Engineering - AI",
    company: "Indian Institute of Technology, Madras",
    year: "May 2025",
    summary:
      "Completed advanced training focused on prompt design, practical LLM workflows, and AI-first problem solving for real-world automation use cases.",
  },
  {
    role: "Video Editor",
    company: "Edapt (AI Research Company) - Full-time",
    year: "Jan 2025 - NOW",
    summary:
      "Edit and deliver short-form and long-form videos for digital platforms, create reels and promotional content, and use AI automation tools to speed up repetitive editing workflows.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {careerItems.map((item) => (
            <div className="career-info-box" key={`${item.role}-${item.year}`}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.role}</h4>
                  <h5>{item.company}</h5>
                </div>
                <h3 className="career-year">{item.year}</h3>
              </div>
              <p className="career-summary">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
