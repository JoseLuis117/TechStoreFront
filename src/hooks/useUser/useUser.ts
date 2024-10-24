import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useEffect, useState } from "react";
import { redirect, useNavigate } from "react-router-dom";
import { Customer } from "../../interfaces/users.interface";

export function useUser(){
    const customer = useSelector((state:RootState)=>state.userReducer);

    return{
        user:customer.customer,
        accessToken:customer.accessToken
    }
}