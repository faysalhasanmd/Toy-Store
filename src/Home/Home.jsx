import React, { useEffect } from "react";
import SwpSlider from "./SwpSlider";
import { useLoaderData } from "react-router";
import Marquee from "react-fast-marquee";
import CardSection from "./CardSection";
import PopularCard from "./PopularCard";
import ExtraSection from "../ExtraSection/ExtraSection";
import SubscribeSection from "../SubscribeSection/SubscribeSection";
import Statistics from "./Statistics";
import RecentlyAdd from "./RecentlyAdd";
import GenreSection from "./GenreSection";
import AboutPlatform from "./AboutPlatform";

const Home = () => {
  const data = useLoaderData();
  useEffect(() => {
    document.title = "Movie Master Pro | Home";
  }, []);

  return (
    <div>
      <SwpSlider data={data} />
      <div className="mx-auto flex gap-2 w-full items-center bg-teal-50 p-3 rounded-[7px] my-4">
        <Marquee pauseOnHover>
          <div className="flex flex-wrap gap-3 sm:gap-5 text-[20px] sm:text-[24px] font-bold text-indigo-500 my-4 justify-center">
            {data.map((movie, index) => (
              <p className="text-4xl text-blue-400" key={index}>
                {movie.title}
              </p>
            ))}
          </div>
        </Marquee>
      </div>
      <Statistics data={data}></Statistics>
      <div className="flex flex-col sm:flex-row items-center gap-4 my-16 px-4 sm:px-6 md:px-8">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Top <span className="text-teal-400">Rated</span> Movie
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <PopularCard />
      <div className="flex flex-col sm:flex-row items-center gap-4 my-16 px-4 sm:px-6 md:px-8">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Recently <span className="text-teal-400">Added</span> Movie
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>

      <RecentlyAdd></RecentlyAdd>

      <GenreSection></GenreSection>

      <AboutPlatform></AboutPlatform>

      {/* <CardSection />

      <h2 className="font-grand mt-20 mb-12 w-[80%] mx-auto bg-blue-700 py-3 px-5 rounded-2xl text-center text-white text-base sm:text-xs md:text-xl">
        30% OFF on this items! Don't miss out!
      </h2>
      <ExtraSection /> */}
      <SubscribeSection></SubscribeSection>
    </div>
  );
};

export default Home;
