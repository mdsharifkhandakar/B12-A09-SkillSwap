import { FaStar } from "react-icons/fa";

const TopRatedProviders = ({ skills }) => {
  const topProviders = skills
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <section className="mb-10 px-4 md:px-8 lg:px-16">
      {/* Section title */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">
          Top Rated Providers
        </h2>
        <p className="text-gray-600 text-lg">
          Learn from the best teachers in the local community today
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {topProviders.map((skill, index) => (
          <div
            key={skill.skillId}
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition"
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            {/* Image */}
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-purple-300">
              <img
                src={
                  skill.providerImage ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt={skill.providerName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Provider Info */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {skill.providerName}
            </h3>
            <p className="text-gray-600 mb-3">{skill.category} Expert</p>

            {/* Rating */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-yellow-500 text-[20px]">
                <FaStar />
              </span>
              <span className="text-gray-700 font-bold">
                {skill.rating} / 5.0
              </span>
            </div>

            {/* Skill Name */}
            <p className="text-sm text-gray-500">Teaching {skill.skillName}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopRatedProviders;
