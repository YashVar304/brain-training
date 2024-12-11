// src/pages/CognitiveTraining.jsx
import { useNavigate } from "react-router-dom";
import CardComponent from "../components/CardComponent";
import { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../assets/cognitiveCss.css";

export const CognitiveTraining = () => {
  const PrevArrow = ({ onClick }) => {
    return (
      <div className="custom-arrow custom-prev flex justify-center items-center" onClick={onClick}>
        &#8592;
      </div>
    );
  };
  
  // Custom Next Arrow Component
  const NextArrow = ({ onClick }) => {
    return (
      <div className="custom-arrow custom-next flex justify-center items-cente" onClick={onClick}>
        &#8594;
      </div>
    );
  };
  const navigate = useNavigate();
  const url = `${import.meta.env.VITE_BASE_URL}/api/games`;
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setGames(data.games);
      });
  }, []);

  const settings = {
    
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="carousel-container">
      <h2 className="carousel-title">Explore Cognitive Training Games</h2>
      <Slider {...settings}>
        {games.map((game) => (
          <div key={game.key} className="carousel-card">
            <CardComponent
              title={game.assets.titles.en}
              category="Game"
              imageUrl={game.assets.images.icon}
              buttonDisplay={true}
              navigateTo={`/activity/play?type=GAME&key=${game.key}`}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};
