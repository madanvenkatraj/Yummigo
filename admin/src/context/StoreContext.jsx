import axios from "axios";
import { url as apiBase } from "../assets/assets";
import { createContext, useEffect, useState } from "react";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [token, setToken] = useState("");
  const [admin, setAdmin] = useState(false);
  const [settings, setSettings] = useState(null);


  useEffect(() => {
    async function loadData() {
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
      }
      if (localStorage.getItem("admin")) {
        setAdmin(localStorage.getItem("admin") === "true");
      }
      // Preload settings for dynamic logo in Navbar
      try {
        const resp = await axios.get(`${apiBase}/api/settings`);
        if (resp.data?.success) {
          setSettings(resp.data.data);
        }
      } catch (_) {
        // ignore
      }
    }
    loadData();
  }, []);

  const refreshSettings = async () => {
    try {
      const resp = await axios.get(`${apiBase}/api/settings`);
      if (resp.data?.success) {
        setSettings(resp.data.data);
      }
    } catch (_) {
      // ignore
    }
  };

  const contextValue = {
    token,
    setToken,
    admin,
    setAdmin,
    settings,
    refreshSettings,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
