export default function Contact() {
  return (
    <section id="contact" className="border-y border-cyan-300/10 bg-[#091827]/72 py-28 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-blue-400 uppercase tracking-widest">
          Contact
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Let&apos;s Connect
        </h2>

        <p className="text-gray-400 mt-6 text-lg">
          Open to internships, collaborations,
          freelance projects, and exciting opportunities.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {/* Email */}
          <a
            href="mailto:poojarilavanya19@gmail.com"
            className="
              bg-white/5
              border border-white/10
                rounded-2xl
              p-6
              hover:border-cyan-300/50
              hover:-translate-y-2
              hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
              transition-all
              block
            "
          >
            <h3 className="font-semibold text-xl mb-2">
              Email
            </h3>

            <p className="text-gray-400 break-all">
              poojarilavanya19@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/lavanya-poojari-8a82b22b8/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white/5
              border border-white/10
                rounded-2xl
              p-6
              hover:border-cyan-300/50
              hover:-translate-y-2
              hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
              transition-all
              block
            "
          >
            <h3 className="font-semibold text-xl mb-2">
              LinkedIn
            </h3>

            <p className="text-gray-400">
              View Profile
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Lavanya-1134"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white/5
              border border-white/10
                rounded-2xl
              p-6
              hover:border-cyan-300/50
              hover:-translate-y-2
              hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
              transition-all
              block
            "
          >
            <h3 className="font-semibold text-xl mb-2">
              GitHub
            </h3>

            <p className="text-gray-400">
              View Repository
            </p>
          </a>

        </div>
      </div>
    </section>
  );
}
