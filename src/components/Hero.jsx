function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6"
    >
      <div className="text-center">

        <h1 className="text-5xl font-bold mb-6">
          Hi, I'm{" "}
          <span className="text-cyan-400">
            Pallavi Krishna
          </span>
        </h1>

        <h2 className="text-3xl mb-6">
          Full Stack Developer
        </h2>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          I build responsive web applications using React,
          Python, Flask, MySQL and modern technologies.
        </p>


        <a
          href="#projects"
          className="bg-cyan-500 text-black px-8 py-3 rounded-full font-semibold hover:bg-cyan-400 transition"
        >
          View Projects
        </a>

      </div>
    </section>
  );
}

export default Hero;