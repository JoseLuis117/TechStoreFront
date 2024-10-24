import React from 'react'
import { DeliveryDrivers } from '../../../../interfaces/deliveryDrivers.interface'
import { Tag } from 'primereact/tag';

export const DriverStatusTemplate = (driver: DeliveryDrivers) => {
    let color;
    switch (driver.driverStatus.name) {
        case "Available":
            color = "bg-green-500 text-white"; // Verde brillante para disponible
            break;
        case "Delivering":
            color = "bg-blue-500 text-white"; // Azul brillante para en entrega
            break;
        case "Inactive":
            color = "bg-gray-500 text-white"; // Gris oscuro para inactivo
            break;
        case "Suspended":
            color = "bg-red-500 text-white"; // Rojo para suspendido
            break;
        default:
            color = "bg-gray-300 text-black"; // Gris claro por defecto
            break;
    }
    return <Tag style={{ background: '' }} className={`${color}`}>
            <div className="flex align-items-center gap-2">
                <span className="text-sm">{driver.driverStatus.name}</span>
            </div>
        </Tag>
}
