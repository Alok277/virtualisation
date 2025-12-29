import Headers from "./Headers";
import Sidebar from "./Sidebar";
import "./MainLayout.css";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [openSidebar, setOpenSidebar] = useState(true);

  return (
    <div className="layout-container">
      <aside
        className={
          openSidebar ? `sidebar-container` : "sidebar-container-close"
        }
      >
        <Sidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
      </aside>

      <main className="main-container">
        <header className="header-container">
          <Headers />
        </header>
        <section className="content-container">
          <Outlet />
        </section>
      </main>
    </div>
  );
};
export default MainLayout;
