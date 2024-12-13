// src/pages/CognitiveTraining.jsx
import { useNavigate } from "react-router-dom";
import CardComponent from "../components/CardComponent";
import { useEffect, useState } from "react";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { allTrainings,allGames,skillToGame,skills } from "../data";


// Custom Previous Arrow Component
const PrevArrow = ({ onClick }) => (
  <div className="absolute top-1/2 left-0 transform z-10 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#6f42c1] text-white rounded-full shadow-md cursor-pointer hover:bg-[#845ef7] hover:scale-110 transition duration-300"
    onClick={onClick}>
    &#8592;
  </div>
);

// Custom Next Arrow Component
const NextArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-[#6f42c1] text-white rounded-full shadow-md cursor-pointer hover:bg-[#845ef7] hover:scale-110 transition duration-300"
    onClick={onClick}
  >
    &#8594;
  </div>
);

export const CognitiveTraining = () => {
  const navigate = useNavigate();
  const url = `${import.meta.env.VITE_BASE_URL}/api/games`;
  const [showAllGames, setShowAllGames] = useState(false);
  const [training,setTraining] = useState([]);
  const gamesToShow = showAllGames ? allGames : allGames.slice(0, 6);

  useEffect(() => {
    setTraining(allTrainings);
    
  }, []);

  const settings = {

    infinite: true,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      }
    ],
  };

  return (
    <div className=" mx-auto  p-5 bg-gray-100 rounded-lg bg-[#16181E] bg-[url('/main-banner-bg.png')]">
      <h2 className=" text-4xl font-bold text-white my-16">
        Explore Cognitive Training Activities
      </h2>
      <Slider {...settings}>
        {training.map((training) => (
          <div key={training.key} className="px-2">
            <div className=" rounded-lg  transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardComponent
                title={training.assets.titles.en}
                category="Training"
                imageUrl={training.assets.images.scareIconZodiac}
                buttonDisplay={true}
                navigateTo={`/activity/play?type=TRAINING&key=${training.key}`}
              />
            </div>
          </div>
        ))}
      </Slider>
      <h2 className=" text-4xl font-bold text-white my-16">
        Explore Cognitive Training Games
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 ">
        {gamesToShow.map((game) => (
          <div key={game.key} className="px-2">
            <div className=" rounded-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardComponent
                title={game.assets.titles.en}
                category="Game"
                imageUrl={game.assets.images.icon}
                buttonDisplay={true}
                navigateTo={`/activity/play?type=GAME&key=${game.key}`}
              />
            </div>
          </div>
        ))}
        
      </div> 
      <div className="text-center mt-6">
          <button
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
            onClick={() => setShowAllGames(!showAllGames)}
          >
            {showAllGames ? "Show Less" : "Show More"}
          </button>
        </div>
        {skills.map((skill) => (
  <div key={skill} className="my-16">
    <h2 className="text-4xl font-bold text-white my-16">
      {skill.replaceAll('_', ' ')} 
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {allGames
        .filter((game) => skillToGame[skill]?.includes(game.key))
        .map((game) => (
          <div key={game.key} className="">
            <div className="rounded-lg transition-transform duration-300 hover:scale-105">
              <CardComponent
                title={game.assets.titles.en}
                category="Game"
                imageUrl={game.assets.images.icon}
                buttonDisplay={true}
                navigateTo={`/activity/play?type=GAME&key=${game.key}`}
              />
            </div>
          </div>
        ))}
    </div>
  </div>
))}

    </div>
  );
};
