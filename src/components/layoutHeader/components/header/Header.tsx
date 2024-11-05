import { useContext } from 'react'

import { Link } from 'react-router-dom'

import { FaRegUser } from 'react-icons/fa'
import { LiaShuttleVanSolid } from 'react-icons/lia'
import { MdOutlineDarkMode, MdOutlineShoppingCart } from 'react-icons/md'
import { SlEarphonesAlt } from 'react-icons/sl'

import { Badge } from '../../../badge/Badge'
import { cartContext } from '../../../../contexts/cartContext'
import { RootState } from '../../../../redux/store'
import { ServiceIcons } from '../serviceIcons/ServiceIcons'
import { useSelector } from 'react-redux'

export const Header = ({ change }: { change: () => void }) => {
    const { products } = useSelector((state: RootState) => state.cartReducer);
    const { setVisibleRight } = useContext(cartContext)!;
    return (
        <header className="flex justify-between sm:container sm:mx-auto  px-4 my-6 animate-fade">
            {/* <img src="/public/logo.png" alt="TechStore Logo" className="w-[200px] " /> */}
            <div className="flex flex-col items-center justify-center cursor-pointer" onClick={() => window.location.href = "http://localhost:5173"}>
                <h1 className="text-[var(--surface-900)] tracking-wider">Tech<span className="text-[var(--primary-color)]">Store</span></h1>
                <p className="text-sm font-normal">technology and service</p>
            </div>
            <div className="sm:flex gap-8 hidden">
                <ServiceIcons title="Free Delivery" description="More than 4 items">
                    <LiaShuttleVanSolid data-testid="svg" color="var(--primary-color)" fontSize={'40px'} />
                </ServiceIcons>
                <ServiceIcons title="Technical Support" description="Always Onlyne 24/7">
                    <SlEarphonesAlt data-testid="svg" color="var(--primary-color)" fontSize={'30px'} />
                </ServiceIcons>
            </div>
            <div className="flex gap-4 items-center">
                <MdOutlineDarkMode fontSize={'25px'} className="cursor-pointer" onClick={change} data-testid="darkmodeButton" />
                <Link to={'/auth/login'}>
                    <FaRegUser fontSize={'25px'} className="cursor-pointer text-[var(--text-color)]"></FaRegUser>
                </Link>
                {products.length === 0 ?
                    <MdOutlineShoppingCart fontSize={'30px'} className="cursor-pointer text-[var(--text-color)]" onClick={() => setVisibleRight(true)} />
                    :
                    <Badge quantity={products.length}>
                        <MdOutlineShoppingCart fontSize={'30px'} className="cursor-pointer text-[var(--text-color)]" onClick={() => setVisibleRight(true)} />
                    </Badge>
                }
            </div>
        </header>
    )
}
