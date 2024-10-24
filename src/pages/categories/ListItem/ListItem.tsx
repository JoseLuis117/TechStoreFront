import { classNames } from "primereact/utils";
import { Product } from "../../../interfaces/products.interface";
import { Rating } from "primereact/rating";
import { Tag } from "primereact/tag";
import { getSeverity } from "../../home/components/severity/Severity";
import { ButtonCustomPrime } from "../../../components/buttons/ButtonCustomPrime";

export const listItem = (product: Product, index: number) => {
    return (
        <div className="grid col-span-12" key={product.id_product}>
            <div className={classNames('flex flex-col xl:flex-row xl:items-start p-4 gap-4', { 'border-t-2 surface-border': index !== 0 })}>
                <img className="max-w-[120px] max-h-[120px] shadow-md block xl:block mx-auto rounded-md" src={`/public/${product.prod_url_images[0]}`} alt={product.prod_name} />
                <div className="flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-4">
                    <div className="flex flex-col items-center sm:items-start gap-3">
                        <div className="text-2xl font-bold text-900">{product.prod_name}</div>
                        <Rating value={product.prod_rating} readOnly cancel={false}></Rating>
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-2">
                                <i className="pi pi-tag"></i>
                                <span className="font-semibold">{product.prod_category}</span>
                            </span>
                            <Tag value={product.productStatus.name} severity={getSeverity(product)}></Tag>
                        </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold">${product.prod_price}</span>
                        <ButtonCustomPrime typeButton="NORMAL" icon="pi pi-shopping-cart" className="p-button-rounded" disabled={product.productStatus.name === 'Out of stock'}/>
                    </div>
                </div>
            </div>
        </div>
    );
};