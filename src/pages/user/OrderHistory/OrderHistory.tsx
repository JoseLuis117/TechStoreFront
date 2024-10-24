import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Tag } from "primereact/tag";
import { useState } from "react";
import { ButtonCustomPrime } from "../../../components/buttons/ButtonCustomPrime";
import { Dialog } from "primereact/dialog";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useOrders } from "./hooks/useOrders";
import { Order } from "../../../interfaces/orders.interface";
import { OrderDetailsTable } from "./components/OrderDetailsTable/OrderDetailsTable";
import { OrderStatus } from "./components/OrderStatus/OrderStatus";
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog";


export const OrderHistory = () => {
    const navigate = useNavigate();
    const { customer } = useSelector((state: RootState) => state.userReducer);
    const { orders, visible, order, seeMoreInfo, closeModal, confirmDelete, deleteOrder } = useOrders();

    if (customer.role_id === 1) {
        navigate("/user")
    }
    
    const Actions = (order: Order) => {
        const status = order.orderStatus.name

        const disabled = false;/* status === "Processing" || status === "Shipped" ? true: false; */

        return <div className="flex gap-2">
            <ButtonCustomPrime icon="pi pi-info-circle" typeButton="NORMAL" tooltip="Watch more info" onClick={() => seeMoreInfo(order)} />
            <ButtonCustomPrime icon="pi pi-trash" typeButton="OUTLINED" severity="danger" tooltip="Delete order" disabled={disabled} onClick={()=>confirmDelete(order)}/>
        </div>
    }
    const TotalAmountTemplate = (order: Order) => {
        return (
            <p className="">
                {
                    (order.total_amount)
                        .toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD
            </p>
        )
    };
    
    return (
        <div className="p-4 px-8">
            <ConfirmDialog accept={()=>deleteOrder({id_order:order?.id_order!})}/>
            <Dialog headerClassName='hidden' visible={visible} breakpoints={{ '960px': '75vw', '641px': '90vw' }} style={{ maxWidth: '1200px', width: '100%' }} onHide={() => { if (!visible) return; closeModal(); }}>
                {order &&
                    <OrderDetailsTable order={order} closeModal={() => closeModal()} total_amount={order.total_amount} />
                }
            </Dialog>
            <h2 className="text-2xl font-semibold tracking-wide my-6">Orders</h2>
            <DataTable value={orders} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}>
                <Column field="id_order" header="ID" ></Column>
                <Column field="tracking_code" header="Tracking Code" ></Column>
                <Column header="Order Status" body={OrderStatus}></Column>
                <Column field="total_amount" header="Total Ammount"
                    body={TotalAmountTemplate}
                ></Column>
                <Column field="estimated_delivery_time" header="Delivery Time"
                    body={(order: Order) => <p>{order.estimated_delivery_time?.split('T')[0]}</p>}>
                </Column>
                <Column field="created_at" header="Create At"
                    body={(order: Order) => <p>{order.created_at?.split('T')[0]}</p>}>

                </Column>
                <Column header="Actions" body={Actions}></Column>
            </DataTable>
        </div>
    )
}
