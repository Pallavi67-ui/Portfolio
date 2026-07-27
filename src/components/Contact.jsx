function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 text-white px-6"
    >

      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Contact Me
      </h2>


      <div className="max-w-xl mx-auto bg-slate-900 p-8 rounded-2xl shadow-xl space-y-6 text-lg">


        {/* Email */}

        <p className="flex items-center gap-3">
          <span className="text-cyan-400 font-semibold">
            Email:
          </span>

          <a
            href="mailto:pallavipallavikrishna0@gmail.com"
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            pallavipallavikrishna0@gmail.com
          </a>

        </p>



        {/* Github */}

        <p className="flex items-center gap-3">

          <span className="text-cyan-400 font-semibold">
            GitHub:
          </span>

          <a
            href="https://github.com/Pallavi67-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            Pallavi67-ui
          </a>

        </p>




        {/* LinkedIn */}

        <p className="flex items-center gap-3">

          <span className="text-cyan-400 font-semibold">
            LinkedIn:
          </span>

          <a
            href="https://www.linkedin.com/in/pallavi-krishna-b-67b9bb322/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            Pallavi Krishna
          </a>

        </p>


      </div>

    </section>
  );
}

export default Contact;