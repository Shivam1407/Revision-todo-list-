import { createBrowserRouter, RouterProvider, NavLink,Outlet } from "react-router-dom";
import Home, { githubLoader } from "./Home";
import Dashboard from "./Dashboard";

// Layout Component: Navbar yahan fix rahega, neeche ka content badlega
const Layout = () => (
  <div className="app-shell">
    <nav className="top-navbar">
      {/* Ab active color aur hover effect sidha App.css se aayega */}
      <NavLink to="/">Home</NavLink>
      <NavLink to="/tasks">Tasks Dashboard</NavLink>
    </nav>
    <main className="page-content">
      <Outlet />
    </main>
  </div>
);

// Router Setup
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Parent route
    children: [
      {
        path: "",
        element: <Home />, // '/' par Home dikhega
        loader: githubLoader // Page aane se pehle Github API fetch hogi
      },
      {
        path: "tasks",
        element: <Dashboard /> // '/tasks' par tera Dashboard dikhega
      }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}