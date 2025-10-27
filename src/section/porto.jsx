import albion from "../assets/albion.png";
import VertikalCard from "../component/vertikalCard";

function Porto() {
  return (
    <>
      <div className="grid grid-cols-4 grid-rows-1 gap-5 px-5 py-10">
      <VertikalCard albion={albion}/>
      <VertikalCard albion={albion}/>
      <VertikalCard albion={albion}/>
      <VertikalCard albion={albion}/>

      </div>
    </>
  );
}

export default Porto;
