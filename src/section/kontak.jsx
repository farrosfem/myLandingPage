import farros from "../assets/farros.png";

function Kontak() {
  return (
    <>
      <div className="shadow-xl min-w-2/5 min-h-2/5 text-black px-5 flex justify-center flex-wrap py-2 rounded-2xl bg-neutral-50">
        <h2 className="text-3xl text-center min-w-full max-w-2/5 mb-5 font-semibold">
          berminat dengan saya hubungi aku
        </h2>
        <img
          src={farros}
          alt="farros"
          className="h-auto w-1/5 rounded-2xl drop-shadow-lg object-cover"
        />
        <div className="p-2  w-full flex justify-center mt-5">
          <div className="shadow-lg rounded-lg px-5 py-2 bg-blue-400">
            <a href="#" className="text-2xl font-semibold text-white">
              Hubungi sekarang
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Kontak;
