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
        },
        clearAccount:(state)=>{
            state = {
                accessToken:'',
                customer:{
                    created_at:'',
                    customer_email:'',
                    delivery_address:'',
                    first_name:'',
                    id_customer:0,
                    last_name:'',
                    role_id:0,
                    tel_number:'',
                    updated_at:'',
                    username:''
                }
            }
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
export const { saveLoginState, updateCustomer, updateAccessToken, clearAccount } = CustomerUser.actions
export default CustomerUser.reducer