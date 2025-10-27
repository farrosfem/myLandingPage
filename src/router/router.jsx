import { createBrowserRouter } from "react-router-dom";
import Navbar from "../layout";
import Main from "../pages/mainPages";

export const Router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [
      {
        path: "/main",
        element: <Main />,
      },
    ],
  },
]);
