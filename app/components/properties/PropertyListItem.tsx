import Image from "next/image"
import { PropertyType } from "./PropertyList";


interface PropertyProps {
    property : PropertyType
}

const PropertyListItem : React.FC<PropertyProps> =({
    property
})=> {
    return (
        <div className="cursor-pointer">
            <div className="relative overflow-hidden aspect-square rounded-xl">
                <Image
                    src="/Villas1.avif"
                    alt="Villas"
                    sizes="(max-width: 768px) 768px, (max-width: 1200px): 768px, 768px"
                    fill
                    className="hover:scale-110 object-cover transition-transform duration-300 ease-in-out"
                />
            </div>
            <div className="mt-2">
                <p className="text-lg font-bold">Property Name</p>
            </div>
            <div className="mt-2">
                <p className="text-sm text-gray-500"><strong>$500</strong> per night</p>
            </div>
        </div>
    )
}

export default PropertyListItem;
