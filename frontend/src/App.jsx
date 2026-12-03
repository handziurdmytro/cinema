import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "@/components/layout/Layout/Layout";
import { MovieTitle } from "@/components/movies/MovieTitle/MovieTitle";
import { AboutPage } from "@/pages/AboutPage/AboutPage";
import { BookingPage } from "@/pages/BookingPage/BookingPage";
import { ContactsPage } from "@/pages/ContactsPage/ContactsPage";
import { ErrorPage } from "@/pages/ErrorPage/ErrorPage";
import { HomePage } from "@/pages/HomePage/HomePage";
import { MoviePage } from "@/pages/MoviePage/MoviePage";
import { MoviesPage } from "@/pages/MoviesPage/MoviesPage";
import { NotFoundPage } from "@/pages/NotFoundPage/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    handle: { crumb: () => "Головна" },
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          {
            path: "about",
            element: <AboutPage />,
            handle: { crumb: () => "Про кінотеатр" },
          },
          {
            path: "movies",
            handle: { crumb: () => "Афіша" },
            children: [
              { index: true, element: <MoviesPage /> },
              {
                path: ":movieId",
                handle: {
                  crumb: (params) => <MovieTitle id={params.movieId} />,
                },
                children: [
                  { index: true, element: <MoviePage /> },
                  {
                    path: "sessions/:sessionId",
                    element: <BookingPage />,
                    handle: { crumb: () => "Купівля квитка" },
                  },
                ],
              },
            ],
          },
          {
            path: "contacts",
            element: <ContactsPage />,
            handle: { crumb: () => "Контакти" },
          },
          {
            path: "*",
            element: <NotFoundPage />,
            handle: { crumb: () => "Сторінку не знайдено" },
          },
        ],
      },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
