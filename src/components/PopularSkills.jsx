import { Link } from "react-router";

const PopularSkills = ({ skills }) => {
  // single skill card
  const SkillCard = ({ skill, index }) => (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <img
        src={skill.image}
        alt={skill.skillName}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
            {skill.category}
          </span>
          <div className="flex items-center gap-1">
            <svg
              className="w-5 h-5 text-yellow-400 fill-current"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="text-gray-700 font-semibold">{skill.rating}</span>
          </div>
        </div>

        {/* skill titel */}
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {skill.skillName}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{skill.description}</p>

        {/* Name + price */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">by {skill.providerName}</p>
          <p className="text-2xl font-bold text-purple-600">${skill.price}</p>
        </div>

        {/* details button */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {skill.slotsAvailable} slots left
          </span>
          <Link
            to={`/skill-details/${skill.skillId}`}
            className="bg-purple-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-600 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <section className="mb-25 px-4 md:px-8 lg:px-16">
      {/* section title */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400">
          Popular Skills
        </h2>
        <p className="text-gray-600 text-lg">
          Discover the most sought-after skills in your area
        </p>
      </div>

      {skills.length === 0 ? (
        <p className="text-center text-gray-500">Loading skills...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.slice(0, 6).map((skill, index) => (
            <SkillCard key={skill.skillId} skill={skill} index={index} />
          ))}
        </div>
      )}
    </section>
  );
};

export default PopularSkills;
