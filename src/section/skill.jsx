import HorizontalCard from "../component/horizontalCard";
import react from "../assets/react.svg";

function Skill() {
  return (
    <>
      <div className="flex items-center text-5xl ">
        <h2 className="underline underline-offset-[20px]">
          Teknologi yang saya gunakan
        </h2>
      </div>
      <div className="grid grid-cols-2 grid-rows-2 gap-5  py-12 px-6">
        <HorizontalCard img={react} gambar={true}>
          React adalah skill dasar yang saya pelajari untuk kategory library.
          disini saya mempelajari konsep state, komponen, effect, dan mengunakan
          routing
        </HorizontalCard>
        <HorizontalCard img={react} gambar={true}>
          React adalah skill dasar yang saya pelajari untuk kategory library.
          disini saya mempelajari konsep state, komponen, effect, dan mengunakan
          routing
        </HorizontalCard>
        <HorizontalCard img={react} gambar={true}>
          React adalah skill dasar yang saya pelajari untuk kategory library.
          disini saya mempelajari konsep state, komponen, effect, dan mengunakan
          routing
        </HorizontalCard>
        <HorizontalCard img={react} gambar={true}>
          React adalah skill dasar yang saya pelajari untuk kategory library.
          disini saya mempelajari konsep state, komponen, effect, dan mengunakan
          routing
        </HorizontalCard>
      </div>
    </>
  );
}

export default Skill;
