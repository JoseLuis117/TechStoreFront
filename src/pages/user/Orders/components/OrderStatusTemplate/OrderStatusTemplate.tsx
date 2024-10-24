import { Tag } from "primereact/tag";
import { Order } from "../../../../../interfaces/orders.interface";

export const OrderStatusTemplate = (rowData: Order) => {
    let color;
    switch (rowData.orderStatus.name) {
        case "Processing":
            color = "bg-yellow-500 text-white"; // Verde brillante para disponible
            break;
        case "Shipped":
            color = "bg-blue-500 text-white"; // Azul brillante para en entrega
            break;
        case "Delivered":
            color = "bg-green-500 text-white"; // Gris oscuro para inactivo
            break;
        case "Cancelled":
            color = "bg-red-500 text-white"; // Rojo para suspendido
            break;
        case "Refunded":
            color = "bg-orange-400 text-whitetext-white"; // Rojo para suspendido
            break;
        case "Failed":
            color = "bg-red-600 text-white"; // Rojo para suspendido
            break;
        default:
            color = "bg-gray-300 text-black"; // Gris claro por defecto
            break;
    }
    return <Tag style={{ background: '' }} className={`${color}`}>
        <div className="flex align-items-center gap-2">
            <span className="text-sm">{rowData.orderStatus.name}</span>
        </div>
    </Tag>
};