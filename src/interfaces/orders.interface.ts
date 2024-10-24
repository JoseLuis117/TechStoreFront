export interface Order {
    id_order: number;
    delivery_address: string;
    total_amount: number;
    orderStatus: {
        name: string;
    };
    estimated_delivery_time: string;
    tracking_code: string;
    customer: Customer;
    orderDetails: OrderDetail[];
    deliveryDriver: DeliveryDriver;
    created_at:string
}

export interface Customer {
    id_customer: number;
    first_name: string | null;
    last_name: string | null;
    customer_email: string;
    delivery_address: string;
    tel_number: string;
}

export interface OrderDetail {
    product_id: number;
    quantity: number;
    product: Product;
}

export interface Product {
    prod_code: string;
    prod_name: string;
    prod_price: number;
    prod_url_images:string[]
}

export interface DeliveryDriver {
    first_name: string;
    last_name: string;
    driver_email: string;
    tel_number: string;
    id_driver: number;
}
