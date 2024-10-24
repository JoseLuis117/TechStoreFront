import { Dispatch, SetStateAction } from "react";

export interface CartContextProps{
    visibleRight:boolean,
    setVisibleRight:Dispatch<SetStateAction<boolean>>
}