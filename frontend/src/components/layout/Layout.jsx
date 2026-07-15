import NavigationBar from "./NavigationBar";
import { Outlet } from "react-router-dom";


function Layout() {
  return (
    <>
      <NavigationBar />

      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;