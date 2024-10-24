import { IoMdStar } from "react-icons/io";

export const Stars = ({ rating }: { rating: number }) => {
    const arrayStars = [1, 2, 3, 4, 5];
    return (
        <div className="flex gap-2 justify-center mb-6">
            {arrayStars.map((_, index) => (
                <IoMdStar data-testid="starIcon" key={index + 22} className={`${rating > index ? 'text-yellow-400' : 'text-gray-400'} text-2xl`} />
            ))}
        </div>
    )
}
