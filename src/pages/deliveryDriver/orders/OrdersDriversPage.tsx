import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Order } from '../../../interfaces/orders.interface';
import { RootState } from '../../../redux/store';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ButtonCustomPrime } from '../../../components/buttons/ButtonCustomPrime';
/* import { useOrders } from './hooks/useOrders'; */
import { useCopyClipboard } from '../../../hooks/useCopyClipboard/useCopyClipboard';
import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useDriver } from '../../../hooks/useDriver/useDriver';
import { OrderStatusTemplate } from '../../user/Orders/components/OrderStatusTemplate/OrderStatusTemplate';
import { IDeliveryDriverOrders } from '../../../interfaces/deliveryDriverOrders.interface';
import { CustomerDetails } from './customerDetails/CustomerDetails';
import { OrderDetails } from './orderDetails/OrderDetails';
import { confirmDialog, ConfirmDialog } from 'primereact/confirmdialog';
/* import { InfoTable } from './components/InfoTable/InfoTable';
import { DeliveryDriverInfo } from './components/DeliveryDriverInfo/DeliveryDriverTable';
import { CustomerDetails } from './components/CustomerDetails/CustomerDetails'; */

interface OrderToShow {
    name: string,
    order: IDeliveryDriverOrders | undefined
}

export const OrdersDriversPage = () => {
    const { orders, confirmDelivery } = useDriver();
    const { deliveryDriver } = useSelector((state: RootState) => state.driverReducer);
    const [confirmOrder, setConfirmOrder] = useState<number>();
    const navigate = useNavigate();
    if (deliveryDriver.role.id_role !== 2) {
        navigate("/user");
    }
    const { selectedCell, selectedField, isCellSelectable } = useCopyClipboard();

    const [modalToShow, setModalToShow] = useState<OrderToShow>({ name: '', order: undefined });
    const closeModal = () => {
        setModalToShow({ name: '', order: undefined });
    }
    const confirmModal = ({ order }: { order: IDeliveryDriverOrders }) => {
        setConfirmOrder(order.id_order);
        confirmDialog({
            message: 'Confirming the order is irreversible, are you sure?',
            header: 'Order Confirmation',
            icon: 'pi pi-check-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
        });
    }
    const Actions = (order: IDeliveryDriverOrders) => {
        return <div className="flex flex-col gap-2">
            <div className='flex gap-2'>
                <ButtonCustomPrime icon="pi pi-info-circle" typeButton="NORMAL" tooltip="Order details"
                    onClick={() => setModalToShow({ name: 'info', order })} />
                <ButtonCustomPrime icon="pi pi-user" typeButton="NORMAL" className='bg-cyan-500 text-white border-none'
                    tooltip="Customer details"
                    onClick={() => setModalToShow({ name: 'customer', order })}
                />
                <ButtonCustomPrime icon="pi pi-verified" typeButton="NORMAL" className='bg-green-500 text-white border-none'
                    tooltip="Confirm delivered"
                    onClick={() => confirmModal({ order })}
                />
            </div>
        </div>
    }
    return (
        <div className="p-12">
            <ConfirmDialog accept={()=>confirmDelivery({id_order:confirmOrder!})} />

            <Dialog headerClassName='hidden' breakpoints={{ '960px': '75vw', '641px': '90vw' }} style={{ maxWidth: '800px', width: '100%' }}
                onHide={() => { }} visible={modalToShow?.name !== ''} >
                {modalToShow?.name === "info" &&
                    <OrderDetails order={modalToShow.order?.orderDetails!} closeModal={closeModal} />
                }

                {modalToShow.name === "customer" &&
                    <CustomerDetails customer={modalToShow.order?.customer!} closeModal={closeModal} />
                }
            </Dialog>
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
                <Column field={`estimated_delivery_time`} header="Estimated Delivery Time" body={(order: Order) => order.estimated_delivery_time?.split('T')[0]} />
                <Column field="orderStatus.name" header="Status" body={OrderStatusTemplate} />
                <Column field="actions" header="Actions" body={Actions} />
            </DataTable>
        </div>
    )
}
