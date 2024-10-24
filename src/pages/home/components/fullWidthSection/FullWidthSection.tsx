import { Button } from 'primereact/button'
import { useOnScreen } from '../../../../hooks/useAnimationObserver/AnimationObserver';
import { Link } from 'react-router-dom';

export const FullWidthSection = () => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 1 });
    return (
        <div className={
            `
            ${isVisible ? 'animate-fade' : ''}
            bg-[url(https://cloudfront-us-east-1.images.arcpublishing.com/infobae/3AOREEHXPFBXPMQPYDVRZETSKE.png)] 
            bg-cover w-full h-[400px] my-20 bg-center
            flex justify-center items-center flex-col
            relative
            `
        }>
            <div className="z-20 bg-black opacity-40 absolute w-full h-full"></div>
            <div className='z-30 absolute flex flex-col justify-center items-center gap-4' ref={ref}>
                <h2 className='text-white text-center'>See our latest generation and limited edition consoles</h2>
                <Link to={"products/consolas"}>
                    <Button label='Shop Now' className='font-bold' severity='warning' />
                </Link>

            </div>
        </div>
    )
}
