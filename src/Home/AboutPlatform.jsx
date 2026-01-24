import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const features = [
  {
    title: "Smart Movie Discovery",
    desc: "Easily explore movies by genre, rating, and release year with our intelligent filtering system.",
    icon: "🔍",
  },
  {
    title: "Top Rated Picks",
    desc: "Find the highest-rated movies curated from user reviews and critic scores.",
    icon: "⭐",
  },
  {
    title: "Recently Added",
    desc: "Stay updated with the latest movies added to our growing collection.",
    icon: "🆕",
  },
  {
    title: "User Friendly UI",
    desc: "Enjoy a smooth, responsive, and eye-soothing interface across all devices.",
    icon: "🎨",
  },
  {
    title: "Fast & Secure",
    desc: "Optimized performance with secure data handling for a seamless experience.",
    icon: "⚡",
  },
  {
    title: "Community Driven",
    desc: "Rate, review, and share your favorite movies with the MovieMaster community.",
    icon: "👥",
  },
];

const AboutPlatform = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-gray-50 rounded-3xl">
      {/* Section Header */}
      <div
        data-aos="fade-up"
        className="flex flex-col sm:flex-row items-center gap-4 mb-16"
      >
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-teal-600 whitespace-nowrap">
          About <span className="text-pink-500">MovieMaster</span> Pro
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>

      {/* Description */}
      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="max-w-3xl mx-auto text-center text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed mb-16"
      >
        MovieMaster Pro is a modern movie discovery platform designed for film
        lovers. Explore thousands of movies, discover trending titles, and keep
        track of your favorites — all in one place. Our mission is to make movie
        browsing simple, enjoyable, and personalized for everyone.
      </p>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {features.map((feature, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100} // staggered animation
            className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-6 hover:-translate-y-2"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800 group-hover:text-teal-500 transition-colors duration-300">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutPlatform;
