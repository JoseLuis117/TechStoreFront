import { ReactNode, useRef } from 'react'
import { Toast } from 'primereact/toast';

import { toastContext } from '../../contexts/toastContext';
import styles from './CustomToast.module.css';

export const CustomToast = ({ children }: { children: ReactNode }) => {
    const toastBottomRight = useRef<Toast>(null);
    return (
        <toastContext.Provider value={{ toastBottomRight }}>
            {children}
            <Toast ref={toastBottomRight} position="bottom-right" className={styles.toastCustom} />
        </toastContext.Provider>
    )
}
