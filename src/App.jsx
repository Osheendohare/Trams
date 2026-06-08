import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Team from "./components/Team";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
// import Decoration from "./components/Decoration";

function App() {
  return (
    <>
    {/* <Decoration /> */}


      <Navbar />
      <Hero />
      <Team />
      <About />
      <Services />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;