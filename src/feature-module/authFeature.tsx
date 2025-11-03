
import { Outlet, useLocation } from "react-router-dom";

const AuthFeature = () => {
  const location = useLocation();
  const layoutPages = location.pathname === "/coming-soon" ||location.pathname === "/under-maintenance" ||location.pathname === "/under-construction" ||location.pathname === "/error-404" ||location.pathname === "/error-500";

  return (
    <div className={`${layoutPages ? "bg-white coming-soon" : ""}`}>
      <div className={`main-wrapper ${layoutPages ? "auth-bg" : ""}`}>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthFeature;
