import { createSlice } from "@reduxjs/toolkit";
import { Customer } from "../../interfaces/users.interface";

/* const initialState: Product[] = []; */
export interface InitialStateProps {
    customer: Customer,
    accessToken: string
}
const initialState: InitialStateProps = loadFromSessionStorage();
const CustomerUser = createSlice({
    name: "cart",
    initialState,
    reducers: {
        saveLoginState: (state, { payload }: { payload: InitialStateProps }) => {
            state = payload;
            saveInSessionStorage(state);
            return state;
        },
        updateCustomer: (state, { payload }) => {
            state.customer = payload;
            saveInSessionStorage(state);
            return state;
        },
        updateAccessToken:(state,{payload})=>{
            state.accessToken = payload;
            saveInSessionStorage(state);
            return state;
        }
    }
})
function saveInSessionStorage(user: InitialStateProps) {
    sessionStorage.setItem("user", JSON.stringify(user));
}
function loadFromSessionStorage(): InitialStateProps {
    let customer: InitialStateProps = JSON.parse(sessionStorage.getItem("user")!) || { customer: {}, accessToken: "" };
    return customer;
}
export const { saveLoginState, updateCustomer, updateAccessToken } = CustomerUser.actions
export default CustomerUser.reducer