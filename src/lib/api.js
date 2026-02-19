// API utility for fetching user data by document ID
export const fetchUserByDocument = async (documentID) => {
  const response = await fetch(
    `https://graphperu.daustinn.com/api/query/${documentID}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch user data");
  }
  return response.json();
};
