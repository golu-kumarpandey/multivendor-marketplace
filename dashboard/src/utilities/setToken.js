const setToken = async (token) => {
  localStorage.setItem("accessToken", token);
  return;
};

export default setToken;
