import { useEffect, useState } from "react";

const WhyChooseUs = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    fetch("/whyChooseUs.json")
      .then((res) => res.json())
      .then((data) => setFeatures(data))
      .catch((err) => console.error("Error loading features:", err));
  }, []);

  return (
    <section className="mb-10 px-4 md:px-8 lg:px-16">
      {/* Section Header */}
      <div className="text-center mb-8 md:mb-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">
          Why Choose SkillSwap?
        </h2>
        <p className="text-base md:text-lg text-gray-600">
          The best platform for local skill exchange
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-6 md:p-8 text-white text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            data-aos="fade-up"
            data-aos-delay={feature.delay}
          >
            {/* Icon */}
            <div className="w-16 h-16 mx-auto mb-4">
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">
              {feature.title}
            </h3>
            <p className="text-sm md:text-base opacity-90 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
