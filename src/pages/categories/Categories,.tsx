import { useState } from 'react';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { useProducts } from '../../hooks/useProducts/useProducts';
import { itemTemplate } from './itemTemplate/ItemTemplate';
import styles from './categories.module.css'
import { Select } from '../../components/select/Select';

export const Categories = () => {
    const { products } = useProducts();
    const [layout, setLayout] = useState<"grid" | "list" | (string & Record<string, unknown>) | undefined>('grid');


    const header = () => {
        return (
            <div className="flex justify-between">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
                <div className='flex gap-2 items-center'>
                    <span>Filter By: </span>
                    <Select />
                </div>
            </div>
        );
    };

    return (
        <div className="container mx-auto my-24">
            <DataView className={styles.myCustomGrid} value={products} itemTemplate={(product, layout) => itemTemplate(product, layout, 0)} layout={layout} header={header()} />
        </div>
    )
}

