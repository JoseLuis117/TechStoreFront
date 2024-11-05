import { useState } from 'react';

import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';

import { useDeliveryDrivers } from './hooks/useDeliveryDrivers';
import { useUser } from '../../../hooks/useUser/useUser';
import { useCopyClipboard } from '../../../hooks/useCopyClipboard/useCopyClipboard';

import { ButtonCustomPrime } from '../../../components/buttons/ButtonCustomPrime';
import { NewDeliveryDriverForm } from './components/NewDeliveryDriverForm';
import { DriverStatusTemplate } from './components/DriverStatusTemplate';
import { DeliveryDrivers as DeliveryDriversInterface } from '../../../interfaces/deliveryDrivers.interface';
import { UpdateDriverStatusForm } from './components/UpdateDriverStatusForm';



export default function DeliveryDrivers() {
    useUser();
    const [newDeliveryDriver, setNewDeliveryDriver] = useState<boolean>(false);
    const [visible, setVisible] = useState<boolean>(false);
    const [modalStatus, setModalStatus] = useState<boolean>(false);
    const [driver, setDriver] = useState<DeliveryDriversInterface>();
    const { drivers, loading, updateDriver, deleteDeliveryDriver } = useDeliveryDrivers({ newDeliveryDriver });
    
    const { selectedCell, selectedField, isCellSelectable } = useCopyClipboard();
    const Actions = (driver: DeliveryDriversInterface) => {
        return <div className="flex gap-2">
            <ButtonCustomPrime icon="pi pi-pen-to-square" typeButton="NORMAL" tooltip="Change status" onClick={() => seeMoreInfo(driver)} />
            <ButtonCustomPrime icon="pi pi-trash" typeButton="OUTLINED" severity="danger" tooltip="Delete Driver" onClick={()=>deleteDeliveryDriver({id_driver:driver.id_driver})}/>
        </div>
    }
    const seeMoreInfo = (driver: DeliveryDriversInterface) => {
        setDriver(driver);
        setModalStatus(true);
    }

    return (
        <div className="p-12">
            <Dialog headerClassName='hidden' visible={visible} breakpoints={{ '960px': '75vw', '641px': '90vw' }} style={{ maxWidth: '800px', width: '100%' }} onHide={() => { if (!visible) return; setVisible(false); }}>
                <NewDeliveryDriverForm closeModal={() => setVisible(!visible)} newDeliveryDriver={() => setNewDeliveryDriver(!newDeliveryDriver)} />
            </Dialog>
            <Dialog headerClassName='hidden' visible={modalStatus} breakpoints={{ '960px': '75vw', '641px': '90vw' }} style={{ maxWidth: '800px', width: '100%' }} onHide={() => { if (!visible) return; setVisible(false); }}>
                {driver &&
                    <UpdateDriverStatusForm driver={driver} closeModal={()=>setModalStatus(false)} updateDriver={updateDriver}/>
                }
            </Dialog>
            <div className='mb-8 flex justify-between'>
                <h2 className=''>Delivery Drivers</h2>
                <ButtonCustomPrime typeButton='NORMAL' text='Add driver' onClick={() => setVisible(!visible)} />
            </div>
            <DataTable value={drivers} paginator rows={10}
                emptyMessage="No drivers found." loading={loading}
                cellSelection selectionMode={'single'} selection={selectedCell} onSelectionChange={selectedField} isDataSelectable={isCellSelectable}>

                <Column field="id_driver" header="ID" ></Column>
                <Column field="first_name" header="First Name" ></Column>
                <Column field="last_name" header="Last Name" ></Column>
                <Column field="driver_email" header="Email" ></Column>
                <Column field="tel_number" header="Phone Number" ></Column>
                <Column field="driverStatus.name" header="Driver Status" body={DriverStatusTemplate}></Column>
                <Column header="Actions" field='actions' body={Actions}></Column>

            </DataTable>
        </div>
    );
}
