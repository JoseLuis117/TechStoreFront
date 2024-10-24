import { Link, Outlet, useNavigate } from "react-router-dom"
import { BsArrowLeftCircle } from "react-icons/bs";
import { useUser } from "../../hooks/useUser/useUser";
import { useEffect } from "react";

export const AuthLayout = () => {
    const {  accessToken } = useUser();
    const navigate = useNavigate();
    useEffect(()=>{
        console.log(accessToken);
        if(accessToken){
            navigate("/user")
        }else{
            navigate("/auth/login")
        }
    },[])
    return (
        <main
            className="min-h-screen px-4 flex justify-center items-center 
        bg-cover bg-center bg-[url('https://getwallpapers.com/wallpaper/full/6/5/8/594829.jpg')]

        ">
            <div className="w-full h-full flex max-w-[700px] xl:max-w-[1500px] min-h-[800px] bg-white shadow-2xl animate-translate-l-c">
                <div className="py-8 w-full xl:w-1/2">
                    <Link to={'/'} className="text-black">
                        <BsArrowLeftCircle className="text-4xl ml-8 " />
                    </Link>
                    <Outlet />
                </div>
                <div className="hidden xl:block w-full bg-cover bg-center bg-[url('https://img.freepik.com/premium-photo/assortment-modern-tech-devices-laid-out-blue-background_14117-738152.jpg?w=1380')]">

                </div>
            </div>
        </main>
    )
}
