import { BreadCrumb } from "primereact/breadcrumb";
import { MenuItem } from "primereact/menuitem";
import styles from './BreadCrumb.module.css';
export const BreadCrumbCustom = ({items}:{items:MenuItem[]}) => {
    const home: MenuItem = { icon: 'pi pi-home', url: '/' }
    return (
        <BreadCrumb model={items} home={home} className={`${styles.customBreadCrumbStyles}`} />
    )
}
