import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";
function PublicOnlyRoute () {
    const { user } = useAuth();
const location = useLocation();
    if (user) {
    return <Navigate  to={location.state?.from?.pathname || "/movies"} replace />;
  }

  return <Outlet />;
}
 
export default PublicOnlyRoute;