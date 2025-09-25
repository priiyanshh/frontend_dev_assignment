'use client'
import { WorkerType } from '@/types/workers'
import Image from 'next/image'
import { useState, useEffect, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import dynamic from 'next/dynamic'

const Chart = dynamic(() => import('@/components/Chart'), {
  ssr: false,
  loading: () => <div className="h-48 border rounded-lg animate-pulse" />,
})

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      } finally {
        setLoading(false)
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
    <main id="content" className='min-h-dvh bg-[#000000]'>
      <Navbar />
      <section className='container mx-auto px-4 py-8'>
        <h1 className='text-3xl font-bold mb-8 text-center text-white'>
          Our Workers
        </h1>

        <div
          className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'
          aria-live="polite"
          aria-busy={loading}
        >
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
                  priority={Number(worker.id) <= 6}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className='p-4'>
                <h2 className='text-xl font-semibold'>{worker.name}</h2>
                <p className='text-gray-700'>{worker.service}</p>
                <p className='mt-2 font-medium'>
                  ₹{Math.round(worker.pricePerDay * 1.18)} / day
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='container mx-auto px-4 pb-12'>
        <h2 className='text-xl font-semibold mb-4 text-white'>Analytics</h2>
        <Chart />
      </section>
    </main>
  )
}