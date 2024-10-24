import { Dropdown, DropdownChangeEvent } from "primereact/dropdown"
import { useState } from "react";
import { Filters } from "../../interfaces/Filters.interface";

import style from './Select.module.css';
export const Select = () => {
    const [filters, setFilters] = useState<Filters>();
    const filterData: Filters[] = [
        { name: 'Relevance', code: 'RELEVANCE' },
        { name: 'Name A-Z', code: 'NAME_AZ' },
        { name: 'Name Z-A', code: 'NAME_ZA' },
        { name: 'Higher Price', code: 'HIGHER_PRICE' },
        { name: 'Lower Price', code: 'LOWER_PRICE' },
        { name: 'Newest', code: 'LATEST' },
        { name: 'Best Rating', code: 'BEST_RATING' }
    ];
    return (
        <div className={`card flex justify-content-center ${style.customSelect} ${style.pFocus}`}>
            <Dropdown value={filters} onChange={(e: DropdownChangeEvent) => setFilters(e.value)} options={filterData} optionLabel="name"
                placeholder="Select filter" className="w-full md:w-14rem" />
        </div>
    )
}
