import { combineReducers } from "redux";
import loginReducer from "../login/reducer";
import signUpReducer from "../signUp/reducer";
import userCheckReducer from "../userCheck/reducer";

export default combineReducers({
   loginReducer,
   signUpReducer,
   userCheckReducer
});