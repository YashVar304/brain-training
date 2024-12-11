// src/pages/CognitiveTraining.jsx
import { useNavigate } from "react-router-dom";
export const CognitiveTraining = () => {
  const navigate = useNavigate();
  return (
    <>
      <h1 className="text-white">cognitive training</h1>
      <button className="text-white" onClick={()=>navigate('/activity/session/results')}>Go to </button>
    </>
  );
};