import {useContext, useEffect} from "react";
import {AuthContext} from "../auth.context.jsx";
import {login,register,logout,getCurrentUser} from "../services/auth.api.js";


export const useAuth = () => {
    const context = useContext(AuthContext);
    const {user ,setUser, loading, setLoading} = context;

  const handleLogin = async ({ email, password }) => {
    setLoading(true);

    try {
        const data = await login({ email, password });

        console.log("LOGIN DATA:", data);

        // If backend returns user
        if (data?.user) {
            setUser(data.user);
        }

        return data;
    } catch (err) {
        const message =
            err?.response?.data?.message ||
            err?.message ||
            "Login failed";

        console.error(message);
        throw err;
    } finally {
        setLoading(false);
    }
};

  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);

    try {
        const data = await register({
            username,
            email,
            password,
        });

        console.log("REGISTER DATA:", data);

        if (data?.user) {
            setUser(data.user);
        }

        return data;
    } catch (error) {
        console.error("Registration failed:", error);
        throw error;
    } finally {
        setLoading(false);
    }
};

    const handleLogout = async () => {
        setLoading(true);
        try{
            await logout();
            setUser(null);
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleGetCurrentUser = async () => {
        setLoading(true);
        try {
            const data = await getCurrentUser();
            setUser(data.user);
        } catch (error) {
            console.error("Failed to get current user:", error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
      const getAndSetUser = async () => {
        try {
          const data = await getCurrentUser();
    
          console.log("GET CURRENT USER:", data);
    
          if (data && data.user) {
            setUser(data.user);
          }
        } catch (error) {
          console.error("Get user failed:", error);
        } finally {
          setLoading(false);
        }
      };
    
      getAndSetUser();
    }, [setLoading, setUser]);
    return { user, loading, handleLogin, handleRegister, handleLogout, handleGetCurrentUser };
}
