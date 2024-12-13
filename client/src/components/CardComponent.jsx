import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

const CardComponent = ({ title, category, imageUrl,navigateTo }) => {
    const navigate = useNavigate();
  return (
    <div
      className="relative z-[1] cursor-pointer flex h-52 w-52 items-end rounded-big bg-contain bg-no-repeat p-4 hover:border-[1px] border-heading border-[1px] hover:border-heading border-opacity-70 hover:border-opacity-100"
      style={{ backgroundImage: `url('${imageUrl}')` }}
      onClick={()=>navigate(navigateTo)}
    >
      <div className="flex h-fit w-full flex-wrap items-end justify-between gap-4">
        <div className="absolute inset-0 -z-[1] rounded-big bg-gradient-to-b from-transparent to-darkbg"></div>
        <div className="flex flex-col">
          <p className="font-primary text-lg font-regular text-white">{title}</p>
          <p className="font-primary text-xs font-regular text-white">{category}</p>
        </div>
        
      </div>
    </div>
  );
};

CardComponent.propTypes = {
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
 
};



export default CardComponent;
