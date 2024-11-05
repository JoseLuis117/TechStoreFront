export interface IDeliveryDriverOrders {
    id_order: number;
    delivery_address: string;
    orderStatus: {
        name: string;
    };
    estimated_delivery_time: Date | null;
    tracking_code: string | null;
    customer: Customer;
    orderDetails: OrderDetail[];
}
export interface Customer {
    first_name: string | null;
    last_name: string | null;
    tel_number: string | null;
}

export interface OrderDetail {
    quantity: number;
    product: Product;
}

export interface Product {
    prod_name: string;
    prod_url_images: string[]
}

export interface OrderStatus {
    id_order_status: number;
    name: string;
}