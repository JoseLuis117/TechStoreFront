import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Order } from '../../../interfaces/orders.interface';
import { RootState } from '../../../redux/store';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ButtonCustomPrime } from '../../../components/buttons/ButtonCustomPrime';
import { OrderStatusTemplate } from './components/OrderStatusTemplate/OrderStatusTemplate';
import { useOrders } from './hooks/useOrders';
import { useCopyClipboard } from '../../../hooks/useCopyClipboard/useCopyClipboard';
import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InfoTable } from './components/InfoTable/InfoTable';
import { DeliveryDriverInfo } from './components/DeliveryDriverInfo/DeliveryDriverTable';
import { CustomerDetails } from './components/CustomerDetails/CustomerDetails';

interface OrderToShow {
    name: string,
    order: Order | undefined
}

export const OrdersPage = () => {
    const { customer } = useSelector((state: RootState) => state.userReducer);
    const { orders, setRefreshOrders, refreshOrdersContext, cancelOrder, deleteOrder, updateRow } = useOrders();
    const { selectedCell, selectedField, isCellSelectable } = useCopyClipboard();
    const navigate = useNavigate();
    if (customer.role_id !== 1) {
        navigate("/user");
    }

    const totalTemplate = (rowData: Order) => {
        return <span>${rowData.total_amount.toFixed(2)} USD</span>;
    };

    const [modalToShow, setModalToShow] = useState<OrderToShow>({ name: '', order: undefined });
    const closeModal = () => {
        setModalToShow({ name: '', order: undefined });
    }
    const Actions = (order: Order) => {
        const status = order.orderStatus.name;
        const disabled = status === "Processing" || status === "Shipped" ? true : false;

        return <div className="flex flex-col gap-2">
            <div className='flex gap-2'>
                <ButtonCustomPrime icon="pi pi-info-circle" typeButton="NORMAL" tooltip="Order details"
                    onClick={() => setModalToShow({ name: 'info', order })} />
                <ButtonCustomPrime icon="pi pi-address-book" typeButton="NORMAL" className='bg-orange-500 text-white border-none'
                    tooltip="Delivery driver details"
                    onClick={() => setModalToShow({ name: 'driver', order })}
                />
                <ButtonCustomPrime icon="pi pi-user" typeButton="NORMAL" className='bg-cyan-500 text-white border-none'
                    tooltip="Customer details"
                    onClick={() => setModalToShow({ name: 'customer', order })}
                />
            </div>
            <div className='flex gap-2'>
                <ButtonCustomPrime icon="pi pi-times-circle" typeButton="NORMAL" className='bg-red-500 text-white border-none'
                    tooltip="Cancel order" onClick={() => cancelOrder({ id_order: order.id_order })} />
                <ButtonCustomPrime icon="pi pi-trash" typeButton="OUTLINED" severity="danger" tooltip="Delete order" disabled={disabled} onClick={() => deleteOrder({ id_order: order.id_order })} />
            </div>
        </div>
    }
    return (
        <div className="p-12">
            <refreshOrdersContext.Provider value={{ setRefreshOrders }}>
                <Dialog headerClassName='hidden' breakpoints={{ '960px': '75vw', '641px': '90vw' }} style={{ maxWidth: '800px', width: '100%' }}
                    onHide={() => { }} visible={modalToShow?.name !== ''} >
                    {modalToShow?.name === "info" &&
                        <InfoTable order={modalToShow.order!} closeModal={closeModal} updateRow={updateRow} />
                    }
                    {modalToShow?.name === "driver" &&
                        <DeliveryDriverInfo order={modalToShow.order!} closeModal={closeModal} />
                    }
                    {modalToShow.name === "customer" &&
                        <CustomerDetails order={modalToShow.order!} closeModal={closeModal} />
                    }
                </Dialog>
            </refreshOrdersContext.Provider>

            <div className='mb-8 flex justify-between'>
                <h2 className=''>Orders</h2>
            </div>
            <DataTable value={orders}
                paginator rows={10}
                cellSelection selectionMode={'single'} selection={selectedCell} onSelectionChange={selectedField} isDataSelectable={isCellSelectable}
            >
                <Column field="id_order" header="Order ID" />
                <Column field="delivery_address" header="Delivery Address" />
                <Column field="tracking_code" header="Tracking Code" />
                <Column field="deliveryDriver.first_name" header="Delivery Driver" />
                <Column field="total_amount" header="Total Amount" body={totalTemplate} />
                <Column field={`estimated_delivery_time`} header="Estimated Delivery Time" body={(order: Order) => order.estimated_delivery_time?.split('T')[0]} />
                <Column field="orderStatus.name" header="Status" body={OrderStatusTemplate} />
                <Column field="actions" header="Actions" body={Actions} />
            </DataTable>
        </div>
    )
}
