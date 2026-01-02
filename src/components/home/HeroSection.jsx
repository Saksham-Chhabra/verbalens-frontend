function HeroSection() {
  return (
    // FULL-WIDTH BACKGROUND (same gradient)
    <section className="min-h-screen bg-gradient-to-r from-[#98c4fd] via-[#eef4ff] to-[#ffffff]  [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]">
      {/* CONTENT WRAPPER — this is where margin lives */}
      <main className="flex gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 items-center">
        <div className="flex-1 flex flex-col items-center justify-center space-y-6">
          <div className=" text-gray-800 text-lg font-medium space-y-6">
            An explainable KNN-based system that analyzes linguistic behavior to
            distinguish between truthful and deceptive speech patterns.
          </div>
          <div className="space-x-6">
            <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow-md hover:bg-gray-400 transition duration-300">
              Truth or Lie?
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex-1">
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/detective-with-lie-detector-machine-to-recognise-thief-illustration-svg-download-png-11178636.png"
            alt=""
          />
        </div>
      </main>
    </section>
  );
}

export default HeroSection;
