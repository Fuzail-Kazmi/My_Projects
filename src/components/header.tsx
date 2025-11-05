import React from 'react'

const Header = () => {
    return (
        <>
            <div className='max-w-6xl mx-auto flex justify-between items-center '>
                <div className='flex items-center gap-2'>
                    <img src="/logo.png" height={45} width={45} />
                    <p className='text-base font-bold'>UnityAlgo</p>
                </div>
                <div className='font-bold text-2xl'>
                    TODO-Application
                </div>
                <div></div>
            </div>
        </>
    )
}

export default Header
