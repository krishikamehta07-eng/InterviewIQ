function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center bg-slate-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Ace Your
            <span className="text-blue-600"> Next Interview</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Upload your resume, practice AI-generated mock interviews,
            and receive personalized feedback to land your dream job.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-96 h-96 bg-blue-100 rounded-3xl flex items-center justify-center shadow-xl">
            <span className="text-8xl">🤖</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;