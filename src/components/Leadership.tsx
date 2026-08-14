export default function Leadership() {
  return (
    <section id="leadership" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest">
            Leadership & Activities
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Beyond Academics
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/[0.035] border border-slate-700/80 rounded-2xl p-8 hover:border-cyan-300/40 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">
              Rotaract Club
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>• General Body Member (Year 1)</li>
              <li>• Joint Secretary (Year 2)</li>
              <li>• Community Service</li>
              <li>• Event Management</li>
            </ul>
          </div>

          <div className="bg-white/[0.035] border border-slate-700/80 rounded-2xl p-8 hover:border-cyan-300/40 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">
              CSSB Member
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>• Team Collaboration</li>
              <li>• Event Participation</li>
              <li>• Community Activities</li>
            </ul>
          </div>

          <div className="bg-white/[0.035] border border-slate-700/80 rounded-2xl p-8 hover:border-cyan-300/40 transition-colors">
            <h3 className="text-2xl font-semibold mb-4">
              Extra Curricular
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>• Sports Activities</li>
              <li>• Stage Performer</li>
              <li>• Public Speaking</li>
              <li>• Team Leadership</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
