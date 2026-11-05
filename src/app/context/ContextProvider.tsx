import { ReactNode, useEffect, useState } from "react";
import axios from "axios";
import Cookies from "universal-cookie";
import { GlobalContext } from "../hooks/useGlobals";
import { Member } from "../../lib/types/member";
import useBasket from "../hooks/useBasket";
import { Messages, serverApi } from "../../lib/config";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const cookies = new Cookies();
    if (!cookies.get("accessToken")) localStorage.removeItem("memberData");

    const [authMember, setAuthMember] = useState<Member | null>(
        localStorage.getItem("memberData")
            ? JSON.parse(localStorage.getItem("memberData") as string)
            : null,
    );
    const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());
    useEffect(() => {
        const sessionCookies = new Cookies();
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                const url = error.config?.url || "";
                const protectedRequest = ["/member/detail", "/member/update", "/order/"]
                    .some((path) => url.startsWith(serverApi + path));
                if (error.response?.status === 401 && protectedRequest) {
                    const hadSession = !!localStorage.getItem("memberData");
                    sessionCookies.remove("accessToken", { path: "/" });
                    localStorage.removeItem("memberData");
                    setAuthMember(null);
                    if (hadSession) window.dispatchEvent(new Event("rose:session-expired"));
                    return Promise.reject(new Error(Messages.error2));
                }
                return Promise.reject(error);
            },
        );
        if (sessionCookies.get("accessToken") && localStorage.getItem("memberData")) {
            axios.get(serverApi + "/member/detail", { withCredentials: true })
                .catch(() => undefined);
        }
        return () => axios.interceptors.response.eject(interceptor);
    }, []);
    console.log("=== verify ===");

    return (
        <GlobalContext.Provider
            value={{
                authMember,
                setAuthMember,
                BASKET: useBasket(),
                orderBuilder,
                setOrderBuilder,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export default ContextProvider;