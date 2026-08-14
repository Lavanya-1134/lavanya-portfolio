export default function Achievements() {
  const achievements = [
    {
      title: "AIML Student",
      value: "Tech Enthusiast",
      description:
        "Passionate about Artificial Intelligence, ML and Data Science.",
    },
    {
      title: "Gurudev Creations",
      value: "Designer & Editor",
      description:
        "Worked on graphic design, branding, editing and digital content.",
    },
    {
      title: "Rotaract Club",
      value: "Joint Secretary",
      description:
        "Served as Joint Secretary for one year.",
    },
    {
      title: "CSSB",
      value: "Active Member",
      description:
        "Contributed to organizational activities and digital initiatives.",
    },
    {
      title: "Stage Performer",
      value: "Events Participation",
      description:
        "Participated in cultural events and stage performances.",
    },
    {
      title: "Sports",
      value: "Team Player",
      description:
        "Actively participated in sports activities and competitions.",
    },
  ];

  return (
    <section id="achievements" className="border-y border-cyan-300/10 bg-[#08111f]/72 py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest">
            Achievements
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Highlights & Activities
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {achievements.map((item) => (
            <div
              key={item.title}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-8
                hover:border-cyan-300/50
                hover:shadow-[0_0_35px_rgba(59,130,246,0.2)]
                transition-all
                duration-300
              "
            >
              <h3 className="text-2xl font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-blue-400 font-medium mb-4">
                {item.value}
              </p>

              <p className="text-gray-400">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
