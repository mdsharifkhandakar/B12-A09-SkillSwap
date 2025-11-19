import { useEffect, useState } from "react";
import MyContainer from "../components/MyContainer";
import HeroSlider from "../components/HeroSlider";
import PopularSkills from "../components/PopularSkills";
import HowItWorks from "../components/HowItWorks";
import TopRatedProviders from "../components/TopRatedProviders";
import WhyChooseUs from "../components/WhyChooseUs";
import AOS from "aos";
import "aos/dist/aos.css";

const Homepage = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    // load skills data
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.log("Error loading skills:", err));
  }, []);

  return (
    <div>
      <HeroSlider />
      <MyContainer>
        <PopularSkills skills={skills} />
        <TopRatedProviders skills={skills} />
        <HowItWorks />
        <WhyChooseUs />
      </MyContainer>
    </div>
  );
};

export default Homepage;
