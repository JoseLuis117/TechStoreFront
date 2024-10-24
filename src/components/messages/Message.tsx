import { useEffect, useRef } from 'react';
import { Messages } from 'primereact/messages';
import { AlertProps } from '../../interfaces/message.interface';

export default function Message({ messagesProps }: { messagesProps: AlertProps }) {
    const { severity, text, title, icon } = messagesProps;
    const msgs = useRef<Messages>(null);

    useEffect(() => {
        msgs.current!.show([
            { severity: severity, summary: title, detail: `${text}`, sticky: true, closable: true, life: 1000, icon },
        ]);
    }, [title, text, severity])
    
    return (
        <Messages ref={msgs} />
    )
}