import { useState } from "react";
import { fetchUserByDocument } from "@/lib/api";

export const useUserData = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUser = async (documentID) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserByDocument(documentID);
      setUserData(data);
    } catch (err) {
      setError("Error en la verificación de DNI");
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  const clearUser = () => {
    setUserData(null);
    setError(null);
  };

  return { userData, loading, error, fetchUser, clearUser };
};
