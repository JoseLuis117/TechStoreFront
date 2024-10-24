import { Rating } from "primereact/rating";
import { Product } from "../../../interfaces/products.interface";
import { getSeverity } from "../../home/components/severity/Severity";
import { Tag } from "primereact/tag";
import { ButtonCustomPrime } from "../../../components/buttons/ButtonCustomPrime";

export const GridItem = (product: Product) => {
    return (
        <div className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 p-2" key={product.id_product}>
            <div className="p-4 border surface-border surface-card rounded-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <i className="pi pi-tag"></i>
                        <span className="font-semibold">{product.prod_category}</span>
                    </div>
                    <Tag value={product.productStatus.name} severity={getSeverity(product)}></Tag>
                </div>
                <div className="flex flex-col items-center gap-3 py-5">
                    <img className="w-9 shadow-md rounded-md" src={`/public/${product.prod_url_images[0]}`} alt={product.prod_name} />
                    <div className="text-2xl font-bold">{product.prod_name}</div>
                    <Rating value={product.prod_rating} readOnly cancel={false}></Rating>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-semibold">${product.prod_price}</span>
                    <ButtonCustomPrime typeButton="NORMAL" icon="pi pi-shopping-cart" className="p-button-rounded" disabled={product.productStatus.name === 'Out of stock'}/>
                </div>
            </div>
        </div>
    );
};