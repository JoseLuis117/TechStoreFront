export type SeverityTypes = "info" | "success" | "warn" | "error" | "secondary" | "contrast" | undefined;

export type RegisterInputs = {
    first_name: string,
    last_name: string,
    email: string,
    password: string,
}
export interface AlertProps {
    severity: SeverityTypes,
    text: string,
    title: string,
    icon: string
}