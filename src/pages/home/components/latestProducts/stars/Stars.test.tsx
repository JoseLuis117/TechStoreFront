import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react"
import { Stars } from './Stars';

describe("Stars.tsx",()=>{
    test("Should render stars with text-yellow-500 depending of the rating ",()=>{
        const {debug} = render(<Stars rating={3}/>);
        const stars = screen.getAllByTestId("starIcon");
        let count:number = 0;
        stars.forEach(star=>{
            if(star.className.includes('text-yellow-400')){
                count++;
            }
        })
        expect(count).toBe(3);
    })
})