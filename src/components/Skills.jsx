function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Flask",
    "MySQL",
    "Git",
    "GitHub",
    "Tailwind CSS",
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-slate-950 text-white"
    >
      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-5 max-w-4xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-800 px-6 py-3 rounded-xl hover:bg-cyan-500 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;