'use client'
import { WorkerType } from '@/types/workers'
import Image from 'next/image'
import { useState, useEffect, useMemo } from 'react'
import Navbar from '@/components/Navbar'

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      }
    }
    loadData()
  }, [])

  const visibleWorkers = useMemo(() => {
    return workersData
      .filter((worker) => worker.pricePerDay > 0)
      .filter((worker) => worker.id !== null)
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [workersData])

  return (
    <main className='min-h-dvh bg-[#000000]'>
      <Navbar />
      <section className='container mx-auto px-4 py-8'>
        <h1 className='text-3xl font-bold mb-8 text-center text-white'>
          Our Workers
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {visibleWorkers.map((worker: WorkerType) => (
            <article
              key={worker.id}
              className='border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 bg-white'
              aria-label={worker.name}
            >
              <div className='w-full h-48 relative'>
                <Image
                  src={worker.image}
                  alt={worker.name}
                  fill
                  className='object-cover'
                  priority={Number(worker.id) <= 10}
                />
              </div>
              <div className='p-4'>
                <h2 className='text-xl font-semibold'>{worker.name}</h2>
                <p className='text-gray-600'>{worker.service}</p>
                <p className='mt-2 font-medium'>
                  ₹{Math.round(worker.pricePerDay * 1.18)} / day
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}