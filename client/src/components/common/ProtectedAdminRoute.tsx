import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../../context/AuthContext';

interface ProtectedAdminRouteProps {
    children: React.ReactNode;
}

export const ProtectedAdminRoute = ({ children }: ProtectedAdminRouteProps) => {
    const { isAdmin, loading } = useAuthContext();

    if (loading) {
        return <div className="loading-page">Loading...</div>;
    }

    if (!isAdmin) {
        return <Navigate to="/admin" replace />;
    }

    return <>{children}</>;
};
