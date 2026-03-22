import { Navigate } from "react-router-dom";
import { useAppContext } from '../context/AppContextProvider';

function PrivateRoute({ children, adminOnly=false }) {
  const { user, isLoading } = useAppContext();
  if (isLoading) return <div>Загрузка...</div>;
  if (!user) return <Navigate to="/signin" />;
  if (adminOnly && !user.is_superuser) return <Navigate to="/" />;
  return children;
}

export default PrivateRoute;
