import { AllRoutes } from "./Routes/AllRoutes";
import CareerPath from "./components/CarrerPath";
import Progress from "./components/Progress";

import SkillAssessment from "./components/SkillAssessment";
import Training from "./components/Training";
function App() {
  return (
    <>
      <AllRoutes />
      <SkillAssessment />
      <CareerPath />
      <Training />
      <Progress />
    </>
  )
}
export default App