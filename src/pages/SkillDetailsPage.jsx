import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import MyContainer from "../components/MyContainer";
import { toast } from 'react-toastify';
import { FaStar } from "react-icons/fa";
import { LuBadgeDollarSign } from "react-icons/lu";
import { BsStopwatch } from "react-icons/bs";
import { GrLanguage } from "react-icons/gr";



const SkillDetailsPage = () => {
  const { id } = useParams();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    setLoading(true);
    fetch('/skills.json')
      .then(res => res.json())
      .then(data => {
        if (id) {
          const selectedSkill = data.find(s => s.skillId === parseInt(id));
          setSkill(selectedSkill || null);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching skills:', err);
        toast.error('Failed to load skills');
        setLoading(false);
      });
  }, [id]);

  // Scroll top effect
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Session booked successfully! 🎉');
    setFormData({ name: '', email: '' });
  };

  if (loading) {
    return (
      <MyContainer>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Loading...</p>
          </div>
        </div>
      </MyContainer>
    );
  }

  if (!skill) {
    return (
      <MyContainer>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-500 mb-2">Skill Not Found</h2>
            <p className="text-gray-600">The skill you're looking for doesn't exist.</p>
          </div>
        </div>
      </MyContainer>
    );
  }

  return (
    <MyContainer>
      <div className="py-8 px-4">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Image Only */}
          <div>
            <img
              src={skill.image}
              alt={skill.skillName}
              className="w-full h-auto rounded-lg"
            />
          </div>

          {/* Right - Details Only */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-gray-500">{skill.skillName}</h1>

            <p className="text-lg text-gray-400">Name: {skill.providerName}</p>

            <p className="text-gray-400">Email: {skill.providerEmail}</p>

            <p className="text-gray-400 leading-relaxed">Description: {skill.description}</p>

            <div className="flex items-center gap-2">
              <span className="text-yellow-500 text-2xl"><FaStar /></span>
              <span className="text-xl font-semibold">{skill.rating}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-2xl"><LuBadgeDollarSign /></span>
              <span className="text-xl font-semibold text-cyan-600">Price: ${skill.price}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-2xl"><BsStopwatch /></span>
              <span className="text-xl">Slots Available: {skill.slotsAvailable}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-2xl"><GrLanguage /></span>
              <span className="text-xl">Category: {skill.category}</span>
            </div>
          </div>
        </div>

        {/* Book Session Form */}
        <div className="max-w-2xl mx-auto border-2 border-purple-500 rounded-lg p-8 bg-gradient-to-r from-purple-600 to-purple-800 shadow-lg">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Book Session</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white mb-2 font-semibold">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                className="w-full px-4 py-3 text-black bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 text-black bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white text-2xl py-3 rounded-lg border-2  font-semibold  hover:bg-blue-600 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </MyContainer>
  );
};

export default SkillDetailsPage;