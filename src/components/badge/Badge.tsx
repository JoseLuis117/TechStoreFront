import React from 'react'
import './badge.styles.css';
export const Badge = ({ children, quantity }: { children: React.ReactNode, quantity: number }) => {
    return (
        <div className='relative w-[30px] h-[30px]'>

            <div className='absolute rounded-full bg-[var(--primary-color)] text-white top-[-12px] right-[-10px] w-[17px] h-[17px] 
            text-center text-[14px]'>
                <div className='relative w-full h-full'>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[--primary-color] opacity-75 left-0"></span>
                    <span
                        className='text-[var(--surface-b)]'>{quantity}</span>
                </div>
            </div>
            <div>
                {children}
            </div>
        </div>
    )
}
