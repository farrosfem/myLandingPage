import react from "../assets/react.svg";
import Main from "../pages/mainPages";

function Li({ children }) {
  return (
    <li className="hover:bg-blue-500 hover:text-white rounded-md px-2 py-1 transition-colors delay-100 duration-200 ease-in-out hover:shadow-lg/15">
      {children}
    </li>
  );
}

function Navbar() {
  return (
    <>
      <div className="relative ">
        <nav className="flex justify-between sticky top-0 z-10 bg-[#ffffff] shadow-sm py-4 px-4 gap-5 ">
          <div>
            <img src={react} alt="gambar react" className="w-14 h-auto " />
          </div>
          <div className="min-h-full flex items-center sm:grow justify-center">
            <ul className="text-black flex gap-5 text-center text-2xl">
              <Li>Utama</Li>
              <Li>Tentang Saya</Li>
              <Li>Porto</Li>
              <Li>Kontak</Li>
            </ul>
          </div>
        </nav>
        <main>
          <Main />
        </main>
      </div>
    </>
  );
}

export default Navbar;
