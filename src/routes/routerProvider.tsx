import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import LayoutHeader from '../components/layoutHeader/LayoutHeader'
import { Home } from '../pages/home/Home'
import { useContext, useEffect } from 'react'
import { PrimeReactContext } from 'primereact/api'
import { Categories } from '../pages/categories/Categories,'
import { Error404Page } from '../pages/Error404Page/Error404Page'
import { User } from '../pages/user/User'
import { Product } from '../pages/product/Product'
import { AuthLayout } from '../pages/auth/AuthLayout'
import { Register } from '../pages/auth/register/Register'
import { Login } from '../pages/auth/login/Login'
import { EditUser } from '../pages/user/EditUser/EditUser'
import { BuyProducts } from '../pages/user/BuyProducts/BuyProducts'
import { UserSettings } from '../pages/user/UserSettings/UserSettings'
import { OrderHistory } from '../pages/user/OrderHistory/OrderHistory'
import DeliveryDrivers from '../pages/user/DeliveryDrivers/DeliveryDrivers'
import { OrdersPage } from '../pages/user/Orders/OrdersPage'
const routes = createBrowserRouter([
    {
        path: '',
        element: <LayoutHeader />,
        children: [
            {
                path: '',
                element: <Home />
            },
            {
                path: "products/:category",
                element: <Categories />,
            },
            {
                path: "product/:id",
                element: <Product />
            }
        ],
        errorElement: <Error404Page />
    },
    {
        path: 'auth/*',
        element: <AuthLayout />,
        children: [
            {
                path: 'register',
                element: <Register />
            },
            {
                path: 'login/:token/:url',
                element: <Login />
            },
            {
                path: '*',
                element: <Login />
            }
        ],
        errorElement: <Error404Page />
    },
    {
        path: 'user/',
        element: <User />,
        children: [
            {
                path: ":message?",
                element: <EditUser />
            },
            {
                path: "settings",
                element: <UserSettings />
            },
            {
                path: 'buy',
                element: <BuyProducts />
            },
            {
                path: "orders",
                element: <OrderHistory />
            },
            {
                path: 'delivery-drivers',
                element: <DeliveryDrivers />
            },
            {
                path: 'delivery-orders',
                element: <OrdersPage />
            }
        ]
    }
])
export const RouterProviderComponent = () => {
    /* const { changeTheme } = useContext(PrimeReactContext);
    useEffect(()=>{
        if (changeTheme) {
            changeTheme('lara-light-blue', 'bootstrap4-light-purple', 'theme-link', () => {
                console.log("change")
            })
        }
    },[]) */
    return (
        <RouterProvider router={routes} />
    )
}
