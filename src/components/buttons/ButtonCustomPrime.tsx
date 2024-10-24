import { Button } from 'primereact/button';
import styles from './button.module.css';
import { CSSProperties } from 'react';
export interface ButtonCustomPrimeProps {
    text?: string,
    icon?: string,
    typeButton: ButtonTypes,
    className?: string,
    style?: CSSProperties,
    disabled?: boolean,
    onClick?: (e: any) => void,
    severity?: SeverityTypes,
    tooltip?:string,
    type?:TypeButton
}
type TypeButton = "submit" | "reset" | "button" | undefined;
type ButtonTypes = 'NORMAL' | 'OUTLINED';
type SeverityTypes = "secondary" | "success" | "info" | "warning" | "danger" | "help" | "contrast" | undefined;
export const ButtonCustomPrime = ({ text, icon, typeButton, style, className, disabled, onClick, severity, tooltip, type }: ButtonCustomPrimeProps) => {

    switch (typeButton) {
        case 'NORMAL':
            return <Button
                label={text}
                className={`${styles.normalButton} ${className}`}
                icon={icon}
                style={style}
                disabled={disabled}
                onClick={onClick}
                severity={severity}
                tooltip={tooltip}
                tooltipOptions={{position:'top'}}
                type={type}
            />
        case 'OUTLINED':
            return <Button
                outlined
                label={text}
                className={`${styles.outlinedButton} ${className}`}
                icon={icon}
                style={style}
                disabled={disabled}
                onClick={onClick}
                severity={severity}
                tooltip={tooltip}
                tooltipOptions={{position:'top'}}
                type={type}
            />
        default:
            break;
    }
}
