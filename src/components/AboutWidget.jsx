import { useState } from "react";

const AboutWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return `Hello! I'm Dave, your sales rep here from Salesforce. 
        I've been working at this awesome company for 3 years now.

        I was born and raised in Albany, NY & have been living in 
        Santa Carla for the past 10 years with my wife Tiffany and 
        my twin daughters – Emma and Ella.`;
      case "experience":
        return `Salesforce - 3 years
        Adobe - 2 years
        Oracle - 1 year`;
      case "recommended":
        return `“Dave is an amazing professional and team player!”
        — John, Manager`;
      default:
        return "";
    }
  };

  return (
    <div className="widget">
      <div className="tabs">
        <div
          className={`tab ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          About Me
        </div>
        <div
          className={`tab ${activeTab === "experience" ? "active" : ""}`}
          onClick={() => setActiveTab("experience")}
        >
          Experiences
        </div>
        <div
          className={`tab ${activeTab === "recommended" ? "active" : ""}`}
          onClick={() => setActiveTab("recommended")}
        >
          Recommended
        </div>
      </div>
      <div className="widget-content">{renderContent()}</div>
    </div>
  );
};

export default AboutWidget;
