import { DataTableDataSelectableEvent, DataTableSelectionSingleChangeEvent, DataTableValueArray } from "primereact/datatable";
import { useContext, useState } from "react";
import { toastContext } from "../../contexts/toastContext";

export function useCopyClipboard(){
    const [selectedCell, setSelectedCell] = useState<DataTableValueArray>([]);
    const { toastBottomRight } = useContext(toastContext)!;

    const selectedField = (e: DataTableSelectionSingleChangeEvent<DataTableValueArray>) => {
        const copyElement = e.value;
        toastBottomRight.current!.show({ severity: 'info', summary: 'Copied in to clipboard', life: 1500 });
        navigator.clipboard.writeText(copyElement.value);
    }
    const isCellSelectable = (event: DataTableDataSelectableEvent) =>
        (event.data.field === 'actions' ? false : true);
    return {
        selectedCell,
        selectedField,
        isCellSelectable
    }
}