import navList from "./navlist";

const getNav = (role) => navList.filter((item) => item.role === role);

export default getNav;
