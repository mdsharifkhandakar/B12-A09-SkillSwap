import { useEffect, useState } from "react";

const HowItWorks = () => {
  const [steps, setSteps] = useState([]);

  useEffect(() => {
    fetch("/steps.json")
      .then((res) => res.json())
      .then((data) => setSteps(data))
      .catch((err) => console.error("Error loading steps:", err));
  }, []);

  return (
    <section className="mb-10 px-6 md:px-12 lg:px-15 py-25">
      {/* Section title */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">
          How It Works
        </h2>
        <p className="text-gray-300 text-lg">
          Start learning or teaching in 4 simple steps
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex flex-col justify-between text-center p-10 bg-white/5 rounded-2xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition duration-300 h-full"
            data-aos="fade-up"
            data-aos-delay={step.delay}
          >
            <div>
              <div
                className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center mx-auto mb-8 shadow-md`}
              >
                <span className="text-white text-4xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
