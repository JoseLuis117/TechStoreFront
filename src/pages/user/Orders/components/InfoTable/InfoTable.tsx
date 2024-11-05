import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import { Order, OrderDetail } from "../../../../../interfaces/orders.interface";
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { Nullable } from "primereact/ts-helpers";
import { useDeliveryTime } from "../../hooks/useDeliveryTime";
export interface InfoTableProps {
    order: Order,
    closeModal: () => void,
    updateRow: ({ newOrder }: { newOrder: Order; }) => Promise<void>
}
export const InfoTable = ({ order, closeModal, updateRow }: InfoTableProps) => {
    const [products, setProducts] = useState<OrderDetail[]>(order.orderDetails);
    const [date, setDate] = useState<Nullable<Date>>(null);
    const { changeEstimatedDeliveryTime } = useDeliveryTime({order, closeModal, updateRow});

    const Image = (product: OrderDetail) => {
        return <img src={`/${product.product.prod_url_images[0]}`} className="max-w-[45px]"></img>
    }
    return (
        <div className="p-12 flex flex-col gap-4">
            <h2 className='mb-8'>Products</h2>
            <DataTable value={products} paginator rows={10} emptyMessage="No products found.">
                <Column field="product_id" header="Product ID"></Column>
                <Column field="product.prod_code" header="Product Code"></Column>
                <Column field="product.prod_name" header="Product Name"></Column>
                <Column field="product.prod_price" header="Price"></Column>
                <Column field="quantity" header="Quantity"></Column>
                <Column field="images" header="Image" body={Image} />
            </DataTable>
            <div className="flex flex-col gap-2 max-w-[350px]">
                <span>Estimated delivery time</span>
                <div className="flex gap-4">
                    <Calendar minDate={new Date(new Date().getTime()+ 1000*60*60*24)} id="buttondisplay" value={date} onChange={(e) => setDate(e.value)} showIcon dateFormat="dd/mm/yy"/>
                    <ButtonCustomPrime text="Change" typeButton="NORMAL" onClick={()=>changeEstimatedDeliveryTime({estimated_delivery_time:date})} />
                </div>
            </div>

            <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
        </div>
    );
}
