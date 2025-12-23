const Sidebar = ({ openSidebar, setOpenSidebar }) => {
  return (
    <>
      <ul>
        <ol>Products</ol>
        <ol>Reports</ol>
        <ol> Settings</ol>
      </ul>
      <button onClick={() => setOpenSidebar(!openSidebar)}>toggle</button>
    </>
  );
};
export default Sidebar;
