import ReactDOM from "react-dom/client";
import Body from "./components/Body";
import Header from "./components/Header";
import {
  Outlet,
  createBrowserRouter,
  RouterProvider,
  UNSAFE_RouteContext,
} from "react-router-dom";
import Error from "./components/Error";
import Cart from "./components/Cart";
import RestaurantMenu from "./components/RestaurantMenu";
import { lazy, Suspense } from "react";
import store from "./store";

const About = lazy(() => import("./components/About"));

import userContext from "../utils/userContext";
import { Provider } from "react-redux";

/*
App structure

AppLayout
  - Header
    -logo
    -NavBar
      -Home
      -AboutUs
      -Cart    
  
  - Body
    -Search
    -ResCardContainer
      -ResCard
  - Footer



*/
const AppLayout = () => {
  return (
    <div>
      <Provider store={store}>
        <userContext.Provider value={{ logedInUser: "pralhad" }}>
          <Header />
          <Outlet />
        </userContext.Provider>
      </Provider>
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Body /> },
      {
        path: "/about",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <About />
          </Suspense>
        ),
      },
      { path: "/cart", element: <Cart /> },
      { path: "/restoMenu/:resId", element: <RestaurantMenu /> },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
