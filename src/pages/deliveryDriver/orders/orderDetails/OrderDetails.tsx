import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import { OrderDetail } from "../../../../interfaces/deliveryDriverOrders.interface";
import { ButtonCustomPrime } from "../../../../components/buttons/ButtonCustomPrime";
import { FloatLabel } from "primereact/floatlabel";
import { Dropdown } from "primereact/dropdown";
import styles from "./Dropdown.module.css";
export interface InfoTableProps {
    order: OrderDetail[],
    closeModal: () => void,
}
export const OrderDetails = ({ order, closeModal }: InfoTableProps) => {
    const [products, setProducts] = useState<OrderDetail[]>(order);
    const Image = (product: OrderDetail) => {
        return <img src={`/${product.product.prod_url_images[0]}`} className="max-w-[45px]"></img>
    }
    return (
        <div className="p-12 flex flex-col gap-4">
            <h2 className='mb-8'>Products</h2>
            <DataTable value={products} paginator rows={10} emptyMessage="No products found.">
                <Column field="product.prod_name" header="Product Name"></Column>
                <Column field="images" header="Image" body={Image} />
            </DataTable>
            <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
        </div>
    );
}
