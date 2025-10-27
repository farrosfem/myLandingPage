function VertikalCard({albion}) {
  return (
    <>
      <div className="min-w-1/6">
        <img
          src={albion}
          alt="albion"
          className="rounded-tr-md rounded-tl-md drop-shadow-xl "
        />
        <div className="mt-5 px-4 py-2">
          <h2 className="text-3xl text-black underline-offset-2 underline">
            Albion
          </h2>
          <p className="text-justify mt-5 text-lg text-black">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vitae
            alias voluptatum aliquam nesciunt optio eum dicta debitis fuga magni
            temporibus ullam corporis, et, tempora beatae soluta dolore
            cupiditate minima expedita?
          </p>
        </div>
      </div>
    </>
  );
}

export default VertikalCard;
