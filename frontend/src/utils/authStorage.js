import Cookies from "js-cookie";

export const authStorage = {
  setAuth({ token, user }) {
    Cookies.set("auth_token", token, { expires: 7 });
    Cookies.set("auth_user", JSON.stringify(user), {
      expires: 7,
    });
  },

  clearAuth() {
    Cookies.remove("auth_token");
    Cookies.remove("auth_user");
  },

  getToken() {
    return Cookies.get("auth_token") || null;
  },

  getUser() {
    const user = Cookies.get("auth_user");
    return user ? JSON.parse(user) : null;
  },
};
