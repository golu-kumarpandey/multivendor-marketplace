import { jwtDecode } from "jwt-decode";

const returnRole = (token) => {
  console.log(token, "return role token");
  if (token) {
    const decodeToken = jwtDecode(token);
    console.log(decodeToken.role);
    return decodeToken.role;
  } else {
    return "";
  }
};

export default returnRole;
