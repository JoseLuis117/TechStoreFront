import React from "react"

export interface ServiceIconProps {
    title: string,
    description: string,
    children:React.ReactNode
}
export const ServiceIcons = ({description, title, children}:ServiceIconProps) => {
    return (
        <div className="flex gap-3 items-center">
            {children}
            <div className="flex flex-col gap-2">
                <p className="text-base font-semibold">{title}</p>
                <p className="font-light text-sm">{description}</p>
            </div>
        </div>
    )
}
