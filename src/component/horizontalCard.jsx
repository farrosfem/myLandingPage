import react from "../assets/react.svg";
function HorizontalCard({
  children,
  img = react,
  alt = "gambar react",
  gambar = false,
  minH = 24,
  maxH = 24,
}) {
  return (
    <>
      <div
        className={`min-h-${minH} max-h-${maxH} min-w-sm shadow-xl px-4 flex py-1 rounded-md drop-shadow-md bg-neutral-100 items-center`}
      >
        {gambar && <img src={img} alt={alt} className="h-auto w-16 mr-5" />}
        <p className="text-lg flex flex-wrap text-black">{children}</p>
      </div>
    </>
  );
}

export default HorizontalCard;
