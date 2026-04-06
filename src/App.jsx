import { useState } from "react";
import { motion } from "framer-motion";
import profile from "./assets/Profile.jpeg";

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Task Manager",
      type: "mern",
      desc: "Full MERN app with authentication, boards & tasks",
      live: "https://task-frontend-neon.vercel.app",
      github: "https://github.com/Nitinkumar014",
    },
    {
      title: "Todo App",
      type: "mern",
      desc: "Dynamic todo app with backend storage",
      live: "https://todo-frontend-nine-phi.vercel.app",
      github: "https://github.com/Nitinkumar014",
    },
  ];

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-gradient-to-br from-gray-100 to-white dark:from-gray-950 dark:to-black text-gray-900 dark:text-white transition duration-500">

        {/* NAVBAR */}
        <nav className="sticky top-0 backdrop-blur-lg bg-white/30 dark:bg-black/30 border-b border-gray-200 dark:border-gray-800 z-50 px-10 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-500">Nitin Kumar</h1>

          <div className="space-x-6 hidden md:block">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-800"
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </nav>

        {/* HERO */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

          <div className="absolute w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full top-20 left-20"></div>
          <div className="absolute w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full bottom-20 right-20"></div>
          
          <motion.img
  src={profile}
  alt="Nitin Kumar"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-full 
  border-4 border-white/40 dark:border-white/10 
  shadow-xl mb-6"
/>

          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            Hi, I'm <span className="text-blue-500">Nitin Kumar</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 dark:text-gray-400 max-w-xl mb-6"
          >
            Building modern, scalable and visually stunning web applications using MERN stack.
          </motion.p>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href="#projects"
            className="bg-blue-500 px-6 py-3 rounded-xl shadow-lg hover:bg-blue-600"
          >
            Explore Work
          </motion.a>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-10 py-20 max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            className="text-3xl font-bold mb-6 text-blue-500"
          >
            About Me
          </motion.h2>

          <p className="text-gray-600 dark:text-gray-400 leading-7">
            Passionate MERN stack developer with experience building full-stack applications,
            REST APIs, and responsive UI using Tailwind CSS. I love solving real-world problems
            and creating impactful digital products.
          </p>
        </section>

        {/* PROJECT FILTER */}
        <section id="projects" className="px-10 py-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-blue-500 mb-10">Projects</h2>

          <div className="flex justify-center gap-4 mb-10">
            {["all", "mern"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-full ${
                  filter === type
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 dark:bg-gray-800"
                }`}
              >
                {type.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects
              .filter((p) => filter === "all" || p.type === filter)
              .map((p, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="backdrop-blur-lg bg-white/20 dark:bg-white/5 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-xl"
                >
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 my-3">{p.desc}</p>

                  <div className="flex gap-4">
                    <a href={p.live} className="text-blue-500">Live</a>
                    <a href={p.github} className="text-blue-500">GitHub</a>
                  </div>
                </motion.div>
              ))}
          </div>
        </section>
        
        <section id="skills" className="px-10 py-20 bg-gray-100 dark:bg-gray-900">
  <h2 className="text-3xl font-bold text-center text-blue-500 mb-10">Skills</h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
    {[
      "HTML", "CSS", "JavaScript", "ReactJS",
      "NodeJS", "ExpressJS", "MongoDB", "Tailwind CSS",
      "Git & GitHub", "Problem Solving", "Team Work"
    ].map((skill, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.1 }}
        className="p-4 rounded-xl text-center 
        bg-white/40 dark:bg-white/5 backdrop-blur-lg 
        border border-gray-200 dark:border-gray-800 shadow-lg"
      >
        {skill}
      </motion.div>
    ))}
  </div>
</section>

<section className="px-10 py-20 max-w-4xl mx-auto">
  <h2 className="text-3xl font-bold text-blue-500 mb-10 text-center">
    Education
  </h2>

  <div className="space-y-6">

    <motion.div
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: -50 }}
      className="p-6 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800"
    >
      <h3 className="font-bold text-lg">Bachelor of Computer Science</h3>
      <p className="text-gray-500 dark:text-gray-400">
        RIMT University, Mandi Gobindgarh (2019 - 2023)
      </p>
    </motion.div>

    <motion.div
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: 50 }}
      className="p-6 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800"
    >
      <h3 className="font-bold text-lg">High School</h3>
      <p className="text-gray-500 dark:text-gray-400">
        Arya Senior Secondary School (2018 - 2019)
      </p>
    </motion.div>

  </div>
</section>

<section className="px-10 py-20 max-w-4xl mx-auto">
  <h2 className="text-3xl font-bold text-blue-500 mb-10 text-center">
    Training & Internship
  </h2>

  <div className="space-y-6">

    <motion.div
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: -50 }}
      className="p-6 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800"
    >
      <h3 className="font-bold text-lg">Kbizsoft Solutions Pvt.Ltd</h3>
      <p className="text-gray-500 dark:text-gray-400">
        Training-MERN Stack (FEB-2026 To MARCH-2026)
      </p>
    </motion.div>

    <motion.div
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: 50 }}
      className="p-6 rounded-xl bg-white/30 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800"
    >
      <h3 className="font-bold text-lg">Solitaire Infosys Pvt.Ltd</h3>
      <p className="text-gray-500 dark:text-gray-400">
       Insternship MERN Stack (FEB-2023 To JULY-2023)
      </p>
    </motion.div>

  </div>
</section>

        {/* CONTACT */}
        {/* CONTACT */}
<section id="contact" className="px-10 py-20 text-center">
  <h2 className="text-3xl font-bold text-blue-500 mb-10">Contact</h2>

  <div className="max-w-xl mx-auto space-y-6">

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-5 rounded-xl bg-white/40 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800 shadow-lg"
    >
      <p className="text-gray-500">👤 Name</p>
      <h3 className="font-semibold text-lg">Nitin Kumar</h3>
    </motion.div>

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-5 rounded-xl bg-white/40 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800 shadow-lg"
    >
      <p className="text-gray-500">📧 Email</p>
      <h3 className="font-semibold text-lg">nitin7860000@gmail.com</h3>
    </motion.div>

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-5 rounded-xl bg-white/40 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800 shadow-lg"
    >
      <p className="text-gray-500">📱 Mobile</p>
      <h3 className="font-semibold text-lg">+91 8969034031</h3>
    </motion.div>

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-5 rounded-xl bg-white/40 dark:bg-white/5 backdrop-blur border border-gray-200 dark:border-gray-800 shadow-lg"
    >
      <p className="text-gray-500">💻 GitHub</p>
      <a
        href="https://github.com/Nitinkumar014"
        target="_blank"
        className="font-semibold text-lg text-blue-500 hover:underline"
      >
        github.com/NitinKumar014
      </a>
    </motion.div>

  </div>
</section>


        {/* FOOTER */}
        <footer className="text-center py-6 text-gray-500 border-t dark:border-gray-800">
          © 2026 Nitin Kumar
        </footer>

      </div>
    </div>
  );
}