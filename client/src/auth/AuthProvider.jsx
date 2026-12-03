import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";
import { AuthContext } from "./AuthContext.js";

function readUser() {
  try {
    return JSON.parse(sessionStorage.getItem("injibara_user") || "null");
  } catch {
    sessionStorage.removeItem("injibara_user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    const expire = () => setUser(null);
    window.addEventListener("injibara:session-expired", expire);
    return () => window.removeEventListener("injibara:session-expired", expire);
  }, []);

  const value = useMemo(
    () => ({
      user,
      async signIn(email, password) {
        const response = await api.post("/auth/login", { email, password });
        const { accessToken, user: authenticatedUser } = response.data.data;
        sessionStorage.setItem("injibara_access_token", accessToken);
        sessionStorage.setItem(
          "injibara_user",
          JSON.stringify(authenticatedUser),
        );
        setUser(authenticatedUser);
        return authenticatedUser;
      },
      async updateProfile(fullName) {
        const response = await api.patch("/auth/me", { fullName });
        const updatedUser = response.data.data.user;
        sessionStorage.setItem("injibara_user", JSON.stringify(updatedUser));
        setUser(updatedUser);
        return updatedUser;
      },
      async updateAvatar(file) {
        const formData = new FormData();
        formData.append("avatar", file);
        const response = await api.post("/auth/me/avatar", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        const updatedUser = response.data.data.user;
        sessionStorage.setItem("injibara_user", JSON.stringify(updatedUser));
        setUser(updatedUser);
        return updatedUser;
      },
      async signOut() {
        sessionStorage.removeItem("injibara_access_token");
        sessionStorage.removeItem("injibara_user");
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
