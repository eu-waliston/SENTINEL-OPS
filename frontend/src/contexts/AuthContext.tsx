import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import type { ReactNode } from "react";
import type { LoginResponse, User } from "../types/auth";

import { login as loginService } from "../services/auth.service";

interface AuthContextData {
    user: User | null;
    accessToken: string | null;
    loading: boolean;

    login: (
        email: string,
        password: string
    ) => Promise<void>;

    logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({
    children
}: AuthProviderProps) {

    const [user, setUser] = useState<User | null>(null);

    const [accessToken, setAccessToken] = useState<string | null>(
        null
    );

    const [loading, setLoading] = useState(true);

    // ============================================================
    // RESTAURA SESSÃO
    // ============================================================

    useEffect(() => {

        const storedUser = localStorage.getItem(
            "sentinelops_user"
        );

        const storedToken = localStorage.getItem(
            "sentinelops_access_token"
        );

        if (storedUser && storedToken) {

            setUser(JSON.parse(storedUser));

            setAccessToken(storedToken);
        }

        setLoading(false);

    }, []);

    // ============================================================
    // LOGIN
    // ============================================================

    async function login(
        email: string,
        password: string
    ): Promise<void> {

        const result: LoginResponse =
            await loginService({
                email,
                password
            });

        setUser(result.user);

        setAccessToken(result.accessToken);

        localStorage.setItem(
            "sentinelops_user",
            JSON.stringify(result.user)
        );

        localStorage.setItem(
            "sentinelops_access_token",
            result.accessToken
        );

        localStorage.setItem(
            "sentinelops_refresh_token",
            result.refreshToken
        );
    }

    // ============================================================
    // LOGOUT
    // ============================================================

    function logout(): void {

        setUser(null);

        setAccessToken(null);

        localStorage.removeItem(
            "sentinelops_user"
        );

        localStorage.removeItem(
            "sentinelops_access_token"
        );

        localStorage.removeItem(
            "sentinelops_refresh_token"
        );
    }

    // ============================================================
    // PROVIDER
    // ============================================================

    return (
        <AuthContext.Provider
            value={{
                user,
                accessToken,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// ============================================================
// HOOK
// ============================================================

export function useAuth(): AuthContextData {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser utilizado dentro de AuthProvider."
        );
    }

    return context;
}