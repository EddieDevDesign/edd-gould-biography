import { useState } from "react";

const milestones = [
  {
    year: "2003",
    title: "Early animations",
    description: "Edd's first Newgrounds entry",
    id: "career",
    details:
      "On 6 June 2003, Gould published his first Newgrounds entry, titled Edd.",
    link: "#career",
  },
  {
    year: "2004",
    title: "Eddsworld",
    description: "The animated series takes shape",
    id: "career",
    details: "The beginnings of Eddsworld and its original characters",
    link: "#career",
  },
  {
    year: "2012",
    title: "Eddsworld Legacy",
    description: "The series continues after Edd's death",
    id: "legacy",
    details:
      "Edd's passing, the community response, and the continuation of his work",
    link: "#legacy",
  },
  {
    year: "2020",
    title: "Eddsworld Beyond",
    description: "A new chapter begins",
    id: "legacy",
    details: "Eddsworld Beyond and the series entering a new era",
    link: "#legacy",
  },
];

function Milestones() {
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  function toggleMilestone(year) {
    setSelectedMilestone((current) => (current === year ? null : year));
  }

  return (
    <section className="milestones">
      <h2>Eddsworld through the years</h2>

      <div className="milestones-list">
        {milestones.map((milestone) => (
          <div className="milestone" key={milestone.year}>
            <a href={milestone.link} className="milestone-link">
              <h3>{milestone.year}</h3>
              <h4>{milestone.title}</h4>
              <p>{milestone.description}</p>
            </a>

            <button
              type="button"
              className="milestone-details-button"
              onClick={() => toggleMilestone(milestone.year)}
              aria-expanded={selectedMilestone === milestone.year}
              aria-controls={`milestone-details-${milestone.year}`}
            >
              {selectedMilestone === milestone.year
                ? "Hide details"
                : "More details"}
            </button>
          </div>
        ))}
      </div>

      {selectedMilestone !== null && (
        <div className="milestone-details-panel" id="milestone-details-panel">
          {milestones
            .filter((milestone) => milestone.year === selectedMilestone)
            .map((milestone) => (
              <div
                key={milestone.year}
                id={`milestone-details-${milestone.year}`}
              >
                <h3>
                  {milestone.year} — {milestone.title}
                </h3>

                <p>{milestone.details}</p>

                <a href={milestone.link}>Read more in the biography</a>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}

export default Milestones;
