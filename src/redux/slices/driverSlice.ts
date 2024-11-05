import { createSlice } from "@reduxjs/toolkit";
import { DeliveryDriverLogin } from "../../interfaces/deliveryDriver.interface";

/* const initialState: Product[] = []; */
export interface InitialStateProps {
    deliveryDriver: DeliveryDriverLogin,
    accessToken: string
}
const initialState: InitialStateProps = loadFromSessionStorage();
const DriverUser = createSlice({
    name: "driver",
    initialState,
    reducers: {
        saveLoginState: (state, { payload }: { payload: InitialStateProps }) => {
            state = payload;
            saveInSessionStorage(state);
            return state;
        },
        updateDriver: (state, { payload }) => {
            state.deliveryDriver = payload;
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
                deliveryDriver:{
                    driver_email:"",
                    first_name:"",
                    id_driver:0,
                    last_name:"",
                    tel_number:"",
                    driverStatus:{
                        id_driver_status:0,
                        name:""
                    },
                    role:{
                        id_role:0,
                        name:""
                    }
                }
            }
            return state;
        }
    }
})
function saveInSessionStorage(user: InitialStateProps) {
    sessionStorage.setItem("driver", JSON.stringify(user));
}
function loadFromSessionStorage(): InitialStateProps {
    let deliveryDriver: InitialStateProps = JSON.parse(sessionStorage.getItem("driver")!) || { deliveryDriver: {}, accessToken: "" };
    return deliveryDriver;
}
export const { saveLoginState, updateDriver, updateAccessToken, clearAccount } = DriverUser.actions
export default DriverUser.reducer