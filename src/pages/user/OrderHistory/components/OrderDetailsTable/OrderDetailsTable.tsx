import { useState } from "react";
import { Order, OrderDetail } from "../../../../../interfaces/orders.interface";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";


export const OrderDetailsTable = ({ order, closeModal, total_amount }: { order: Order, closeModal: () => void, total_amount: number }) => {
    const [products, setProducts] = useState<OrderDetail[]>(order.orderDetails);
    const Image = (product: OrderDetail) => {
        return <img src={`/${product.product.prod_url_images[0]}`} className="max-w-[45px]"></img>
    }
    const PriceTemplate = (orderDetail: OrderDetail) => {
        return (
            <p className="">
                {orderDetail.product.prod_price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD
            </p>
        )
    }
    const TotalTemplate = (orderDetail: OrderDetail) => {
        return (
            <p className="">
                {
                    (orderDetail.product.prod_price * orderDetail.quantity)
                        .toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD
            </p>
        )
    }
    return (
        <div className="p-12">
            <div className="flex justify-between items-center my-8">
                <h2 >Products</h2>
                <p className="font-bold text-xl">
                    Total: {total_amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD
                </p>
            </div>
            <DataTable value={products} paginator rows={10} emptyMessage="No products found.">
                <Column field="product.prod_code" header="Product Code"></Column>
                <Column field="product.prod_name" header="Product Name"></Column>
                <Column header="Price" body={PriceTemplate}></Column>
                <Column field="quantity" header="Quantity"></Column>
                <Column field="total" header="Total" body={TotalTemplate}></Column>
                <Column field="images" header="Image" body={Image} />
            </DataTable>
            <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal} />
        </div>
    );
}
