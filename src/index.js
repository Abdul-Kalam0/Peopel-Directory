import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import App from "./App";
import Player from "./pages/Player";
import PlayerDetails from "./pages/PlayerDetails";
import Report from "./pages/Report";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/report", element: <Report /> },
  { path: "/players", element: <Player /> },
  { path: "/players/:playerId", element: <PlayerDetails /> },
]);

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(<RouterProvider router={router} />);
