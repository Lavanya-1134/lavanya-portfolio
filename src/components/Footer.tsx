export default function Footer() {
  return (
    <footer className="border-t border-cyan-300/10 bg-[#060b14]/70">

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-8
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-6
        "
      >

        {/* LEFT SIDE */}
        <div className="text-center md:text-left">

          <h3 className="font-bold text-xl text-white">
            Lavanya Poojari
          </h3>

          <p
            className="
              text-blue-400
              text-xs
              uppercase
              tracking-[3px]
              mt-2
            "
          >
            Innovation • Technology • Impact
          </p>

        </div>


        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 text-sm text-gray-400 text-center">

          <span className="text-blue-400 text-lg">
            &lt;/&gt;
          </span>

          <span className="hidden sm:block text-gray-600">
            |
          </span>

          <p>
            © 2026 Lavanya Poojari
            <span className="text-gray-500">
              {" "}Built with{" "}
            </span>

            <span className="text-pink-400">
              ❤️
            </span>

            <span className="text-gray-500">
              {" "}using{" "}
            </span>

            <span className="text-blue-400">
              Next.js
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
}