import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Mission from "./components/Mission";
import Vision from "./components/Vision";
import CoreGoals from "./components/CoreGoals";
import StrategicObjectives from "./components/StrategicObjectives";
import Accreditation from "./components/Accreditation";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Mission />
        <Vision />
        <CoreGoals />
        <StrategicObjectives />
        <Accreditation />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
