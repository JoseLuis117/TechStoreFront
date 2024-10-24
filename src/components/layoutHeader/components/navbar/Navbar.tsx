import { Menubar } from 'primereact/menubar';
import { items } from './data';
import './anchor.styles.css';
export const Navbar = () => {

    return (
        <div className='bg-[var(--primary-color)]'>
            <Menubar model={items} />
        </div>
    )
}
