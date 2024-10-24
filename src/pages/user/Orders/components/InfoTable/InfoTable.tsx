import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useState } from "react";
import { Order, OrderDetail } from "../../../../../interfaces/orders.interface";
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";

export const InfoTable = ({order, closeModal}:{order:Order, closeModal:()=>void}) => {
    const [products, setProducts] = useState<OrderDetail[]>(order.orderDetails);
    const Image = (product:OrderDetail)=>{
        return <img src={`/${product.product.prod_url_images[0]}`} className="max-w-[45px]"></img>
    }
    return (
        <div className="p-12">
            <h2 className='mb-8'>Products</h2>
            <DataTable value={products} paginator rows={10} emptyMessage="No products found.">
                <Column field="product_id" header="Product ID"></Column>
                <Column field="product.prod_code" header="Product Code"></Column>
                <Column field="product.prod_name" header="Product Name"></Column>
                <Column field="product.prod_price" header="Price"></Column>
                <Column field="quantity" header="Quantity"></Column>
                <Column field="images" header="Image" body={Image}/>
            </DataTable>
            <ButtonCustomPrime text="Close" typeButton="OUTLINED" severity="danger" onClick={closeModal}/>
        </div>
    );
}
