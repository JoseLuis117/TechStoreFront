export interface DeliveryDriverLogin {
    id_driver: number;
    first_name: string;
    last_name: string;
    driver_email: string;
    tel_number: string;
    driverStatus: DriverStatus;
    role: Role;
}

export interface DriverStatus {
    id_driver_status: number;
    name: string;
}

export interface Role {
    id_role: number;
    name: string;
}

export interface LoginDeliveryDriverResponse {
    deliveryDriver: DeliveryDriverLogin;
    message:string;
    status:number;
    accessToken: string;
}
