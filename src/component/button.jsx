function Button({ children, onClick }) {
  return (
    <>
      <button
        className="text-white shadow-md mt-4 text-2xl bg-blue-400 py-1 px-2 rounded-lg hover:text-blue-400 hover:bg-white hover:outline-2 ring-blue-400 transition delay-50 duration-150 ease-in-out"
        onClick={onClick}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
