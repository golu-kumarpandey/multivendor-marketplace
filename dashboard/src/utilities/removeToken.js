const removeToken = async () => {
  localStorage.removeItem("accessToken");
  return;
};

export default removeToken;
