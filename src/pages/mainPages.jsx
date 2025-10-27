import Hero from "../section/hero";
import TentangSaya from "../section/tentangSaya.jsx";
import Skill from "../section/skill.jsx";
import Porto from "../section/porto";
import Kontak from "../section/kontak.jsx";
import Footer from "../section/footer.jsx";

function Main() {
  return (
    <>
      <section
        id="section1"
        className="max-w-full min-h-screen bg-white flex justify-evenly "
      >
        <Hero />
      </section>
      <section className="max-w-full bg-blue-400">
        <TentangSaya />
      </section>
      <section
        id="section2"
        className="max-w-full min-h-[50vh] bg-blue-400 flex justify-center items-center flex-wrap"
      >
        <Skill />
      </section>
      <section
        className="max-w-full min-h-[70vh]
      max-h-screen bg-white"
      >
        <Porto />
      </section>
      <section
        id="section3"
        className="max-w-full min-h-screen bg-white flex justify-center items-center"
      >
        <Kontak />
      </section>
      <section className="max-w-full min-h-[10vh] bg-blue-400 flex justify-center items-center">
        <Footer />
      </section>
    </>
  );
}

export default Main;
