import authRducer from "./reducer/authReducer";
import categoryReducer from "./reducer/categoryReducer";
import productReducer from "./reducer/productReducer";

const rootReducer = {
  auth: authRducer,
  category: categoryReducer,
  product: productReducer,
};

export default rootReducer;
