import { Button } from 'primereact/button'

export const Error404Page = () => {
    return (
        <>
            <section className='flex flex-col md:flex-row md:gap-20 justify-center items-center min-h-screen'>
                <div>
                    <img
                        className='max-h-[350px] md:max-h-[500px]'
                        src="https://static.vecteezy.com/system/resources/previews/017/121/981/non_2x/robot-with-404-error-free-vector.jpg" alt="404Robot" />
                </div>
                <div className='space-y-8 md:my-0 my-8 mx-4'>
                    <h2 className='text-6xl font-semibold'>So Sorry!</h2>
                    <h3 className='text-4xl font-semibold max-w-[600px] tracking-wide'>The page you are looking for cannot be found</h3>
                    <p className='text-2xl font-semibold '>Possible Reasons</p>
                    <ul className='flex flex-col gap-4'>
                        <li className='text-xl'>The address may have been typed incorrectly</li>
                        <li className='text-xl'>It may be a broken or outdated link</li>
                    </ul>
                    <div className='flex gap-4'>
                        <Button size='large' severity='contrast' label="Techstore Home"
                            onClick={() => window.location.href = 'http://localhost:5173'} />
                        <Button size='large' severity='contrast' label="Help" outlined />
                    </div>
                </div>
            </section>
        </>
    )
}
