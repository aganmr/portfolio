import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
// Education is wired up but intentionally not shown yet —
// uncomment once its placement in the page is decided.
// import Education from "./components/Education";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <div className="wrap">
          <Hero />
          <About />
          <Skills />
          <Experience />
          {/* <Education /> */}
        </div>
      </main>
      <Footer />
    </>
  );
}
