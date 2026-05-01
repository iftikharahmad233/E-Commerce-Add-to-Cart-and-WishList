import React, { useEffect, useState } from 'react'
import BannerImage from '../../assets/banner.jpg'

const Banner = () => {

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // 24 hours countdown
    const targetTime = new Date().getTime() + 24 * 60 * 60 * 1000

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetTime - now

      if (distance <= 0) {
        clearInterval(timer)
        setTimeLeft({
          hours: 0,
          minutes: 0,
          seconds: 0
        })
        return
      }

      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((distance / (1000 * 60)) % 60)
      const seconds = Math.floor((distance / 1000) % 60)

      setTimeLeft({ hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      className='h-[60vh] mt-[14vh] bg-cover bg-center max-sm:h-[50vh] max-sm:mt-[10vh]'
      style={{ backgroundImage: `url(${BannerImage})` }}
    >
      <div className='max-w-[1300px] mx-auto px-12 h-full flex flex-col items-start justify-center max-sm:px-4 max-sm:items-center max-sm:text-center'>
        
        <h1 className='text-red-600 text-9xl uppercase font-bold tracking-tight max-sm:text-5xl max-sm:mb-2'>
          Big Offer!
        </h1>

        <h2 className='text-zinc-600 text-3xl mt-4 max-sm:text-base max-sm:mt-2 max-sm:px-2'>
          Get ready for our biggest sale of the year!
        </h2>

        <div className='text-6xl font-bold text-zinc-800 flex gap-x-3 mt-6 max-sm:text-3xl max-sm:gap-x-2 max-sm:mt-4'>
          <span className='text-white bg-zinc-800 p-3 max-sm:p-2 max-sm:rounded-md'>
            {String(timeLeft.hours).padStart(2, '0')}
          </span>
          <span className='max-sm:text-2xl'>:</span>

          <span className='text-white bg-zinc-800 p-3 max-sm:p-2 max-sm:rounded-md'>
            {String(timeLeft.minutes).padStart(2, '0')}
          </span>
          <span className='max-sm:text-2xl'>:</span>

          <span className='text-white bg-zinc-800 p-3 max-sm:p-2 max-sm:rounded-md'>
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>

      </div>
    </section>
  )
}

export default Banner