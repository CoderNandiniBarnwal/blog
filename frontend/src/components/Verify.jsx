import React from "react";
import { useUserContext } from "../context/UserContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

function Verify() {
  const { status, setStatus } = useUserContext();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const navigate = useNavigate();

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setStatus("Token not found");
        return;
      }

      try {
        const response = await axios.get("http://localhost:8001/user/verify", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(response);

        const data = response.data;
        if (data.success) {
          setStatus("Email verified successfully");

          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else {
          setStatus("email not verified");
          return;
        }
      } catch (error) {
        setStatus("Server error", error);
      }
    };
    verifyUser();
  }, [token, navigate]);
  return <div>{status}</div>;
}

export default Verify;
