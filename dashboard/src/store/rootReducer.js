import authRducer from "./reducer/authReducer";
import categoryReducer from "./reducer/categoryReducer";
import productReducer from "./reducer/productReducer";
import sellerReducer from "./reducer/sellerReducer";

const rootReducer = {
  auth: authRducer,
  category: categoryReducer,
  product: productReducer,
  seller: sellerReducer,
};

export default rootReducer;
