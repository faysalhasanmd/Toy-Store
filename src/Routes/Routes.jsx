import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Footer from "../Footer/Footer";
import CardSection from "../Home/CardSection";
import PopularCard from "../Home/PopularCard";
import MyProfile from "../MyProfile/MyProfile";
import Login from "../../Authentication/Login";
import Register from "../../Authentication/Register";
import AuthRoot from "../Root/AuthRoot";
import ViewDetails from "../Home/ViewDetails";
import TryNowForm from "../Home/TryNow";
import TryNow from "../Home/TryNow";
import Loading from "../../Loading/Loading";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import Error from "../Error/Error";
import AllMovie from "../Navbar/component/AllMovie";
import AddMovie from "../Navbar/component/AddMovie";
import MovieDetails from "../Navbar/component/MovieDetails";
import RecentlyAdd from "../Home/RecentlyAdd";
import MyCollection from "../Navbar/component/MyCollection";
import EditMovie from "../Navbar/component/EditMovie";
import MovieUpdateSuccess from "../Navbar/component/MovieUpdateSuccess";
import GenreMovies from "../Home/GenreMovies";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () =>
          fetch("http://localhost:3000/movie").then((res) => res.json()),
      },
      {
        path: "/footer",
        element: <Footer></Footer>,
      },
      {
        path: "/card-section",
        loader: () => fetch("/data.json").then((res) => res.json()),
        element: <CardSection></CardSection>,
      },
      {
        path: "/popular-card",
        element: <PopularCard></PopularCard>,
        loader: () =>
          fetch("http://localhost:3000/movie?minRating=9").then((res) =>
            res.json(),
          ),
      },
      {
        path: "/recent-movies",
        element: <RecentlyAdd></RecentlyAdd>,
        loader: () =>
          fetch("http://localhost:3000/movie/recent").then((res) => res.json()),
      },
      // routes.jsx
      {
        path: "/movie/my-collection",
        element: <MyCollection />,
      },
      {
        path: "/genre/:genre",
        element: <GenreMovies />,
      },

      {
        path: "/all-movie",
        element: <AllMovie></AllMovie>,
        loader: () =>
          fetch("http://localhost:3000/movie").then((res) => res.json()),
      },
      {
        path: "/my-collection",
        element: <MyCollection></MyCollection>,
        loader: () => fetch("/data.json").then((res) => res.json()),
      },
      {
        path: "/edit-movie/:id",
        element: <EditMovie />,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/movie/${params.id}`),
      },
      {
        path: "/movie-updated/:id",
        element: <MovieUpdateSuccess />,
      },

      {
        path: "/add-movie",
        element: <AddMovie></AddMovie>,
      },
      {
        path: "/movie-details/:id",
        element: <MovieDetails></MovieDetails>,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/movie/${params.id}`).then((res) =>
            res.json(),
          ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthRoot></AuthRoot>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/view-details/:toyId",
    element: (
      <PrivateRoute>
        <ViewDetails />
      </PrivateRoute>
    ),
  },
  {
    path: "/my-profile",
    element: (
      <PrivateRoute>
        <MyProfile></MyProfile>
      </PrivateRoute>
    ),
  },
  {
    path: "/try-now",
    element: <TryNow></TryNow>,
  },
  {
    path: "/Loading",
    element: <Loading></Loading>,
  },
  {
    path: "*",
    element: <Error></Error>,
  },
]);
