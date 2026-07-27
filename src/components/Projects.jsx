function Projects() {
  const projects = [
    {
      title: "Student Placement Prediction",
      desc: "Machine Learning based placement prediction system using Python, Flask and MySQL."
    },
    {
      title: "Weather Prediction",
      desc: "Weather condition prediction using Machine Learning algorithms."
    },
    {
      title: "Personal Portfolio",
      desc: "Responsive portfolio website built with React and Tailwind CSS."
    }
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-slate-900 text-white"
    >
      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-slate-800 p-6 rounded-2xl hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {project.title}
            </h3>

            <p className="text-gray-300">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;