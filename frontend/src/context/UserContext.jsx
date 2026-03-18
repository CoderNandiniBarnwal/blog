//UserContext

import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setuserName] = useState("");
  const [role, setRole] = useState("");
  const [picture, setPicture] = useState();
  const [status, setStatus] = useState("Verifying...");
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <UserContext.Provider
      value={{
        email,
        setEmail,
        password,
        setPassword,
        userName,
        setuserName,
        role,
        setRole,
        picture,
        setPicture,
        isLogoutOpen,
        setIsLogoutOpen,
        status,
        setStatus,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export const useUserContext = () => useContext(UserContext);
