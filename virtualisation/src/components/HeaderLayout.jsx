import Headers from "../components/Headers";
import { Outlet } from "react-router-dom";

const HeaderLayout = () => {
  return (
    <>
      <Headers />
      <main style={{ padding: "16px" }}>
        <Outlet />
      </main>
    </>
  );
};

export default HeaderLayout;
