export interface DeliveryDrivers {
    id_driver: number;
    first_name: string;
    last_name: string;
    driver_email: string;
    driver_password: string; // Puede omitirse si no se necesita
    tel_number: string;
    driver_status_id: number;
    created_at: string;
    updated_at: string;
    role_id: number;
    driverStatus: {
        name: string;
    };
}
