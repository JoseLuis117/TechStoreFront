export interface Customer {
    created_at: string; // Puedes ajustar el tipo según cómo se devuelva la fecha (ISO string o Date)
    customer_email: string;
    delivery_address: string;
    first_name: string;
    id_customer: number;
    last_name: string;
    role_id: number;
    tel_number: string;
    updated_at: string;
    username: string;
}