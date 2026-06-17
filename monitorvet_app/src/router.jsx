import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import PetsPage from "./pages/PetsPage";
import MedicamentosPage from "./pages/MedicamentosPage";
import HistoricoPage from "./pages/HistoricoPage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "pets",
        element: <PetsPage />,
      },
      {
        path: "medicamentos",
        element: <MedicamentosPage />,
      },
      {
        path: "historico",
        element: <HistoricoPage />,
      },
    ],
  },
]);

export default router;