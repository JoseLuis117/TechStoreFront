export interface CarruselItemProps{
    id:number,
    title:string,
    description:string,
    img:string,
    overlayImg:string
}
export interface CarruselContextType {
    change: (direction: "prev" | "next") => void,
    actualId: number
}