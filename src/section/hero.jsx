import farros from "../assets/farros.png";
import Button from "../component/button";
import { useTypewriter } from "react-simple-typewriter";

function Hero() {
  const [text] = useTypewriter({
    words: ["Farros Aradhana Surono"],
    loop: Infinity,
    delaySpeed: 3000,
    typeSpeed: 50,
    deleteSpeed: 75,
  });

  return (
    <>
      <div className="min-h-screen items-center flex justify-center">
        <img
          src={farros}
          alt="gambar saya"
          className="drop-shadow-xl rounded-lg "
        />
      </div>
      <div className="min-h-screen flex items-center max-w-1/3">
        <div className="text-black  ">
          <h2 className="font-bold text-4xl flex flex-wrap mb-2">
            Perkenalkan nama Saya
            <span className="text-blue-400 w-full">{text}</span>
          </h2>
          <p className="text-xl flex flex-wrap">
            Saya senang sekali mengeksplore dunia teknologi dan ini adalah
            website porto milik saya feel free to see it.
          </p>
          <Button>Tentang Saya</Button>
        </div>
      </div>
    </>
  );
}

export default Hero;
