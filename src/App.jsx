import { Router } from "./router/router.jsx";
import { RouterProvider } from "react-router-dom";

function App() {
  return (
    <>
      <RouterProvider router={Router} />
    </>
  );
}

export default App;
