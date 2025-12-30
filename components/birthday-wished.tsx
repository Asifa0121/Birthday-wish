'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { FaBirthdayCake, FaGift } from 'react-icons/fa'
import { GiBalloons } from 'react-icons/gi'

const Confetti = dynamic(() => import('react-confetti'), { ssr: false })

export default function BirthdayWish() {
  const [opened, setOpened] = useState(false)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const resize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <div className="
      min-h-screen flex items-center justify-center p-4 overflow-hidden
      bg-gradient-to-br from-pink-400 via-yellow-300 to-purple-400
    ">

      {/* CONFETTI */}
      {opened && (
        <Confetti
          width={size.width}
          height={size.height}
          numberOfPieces={600}
        />
      )}

      {/* GIFT BOX */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 180 }}
            className="text-center cursor-pointer"
            onClick={() => setOpened(true)}
          >
            <FaGift className="text-[140px] sm:text-[180px] text-red-700 animate-bounce mx-auto drop-shadow-xl" />
            <p className="mt-6 text-2xl font-extrabold text-white tracking-wide">
              CLICK THE GIFT 👉🏻 🎁
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BIRTHDAY CARD */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="w-full max-w-md"
          >
            <Card className="
              rounded-3xl shadow-2xl border-4
              bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-300
              border-pink-500
            ">
              
              <CardHeader className="text-center space-y-2">
                <motion.h1
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="
                    text-4xl sm:text-5xl font-extrabold
                    text-transparent bg-clip-text
                    bg-gradient-to-r from-red-600 via-pink-600 to-purple-700
                    drop-shadow-lg
                  "
                >
                  🥰 HAPPY BIRTHDAY 🍰
                </motion.h1>

                {/* NAME */}
                <CardTitle className="
                  text-3xl sm:text-4xl font-black text-center
                  text-blue-700 tracking-widest ml-44
                ">
                       ALI ALVI..
                </CardTitle>

                <CardDescription className="text-lg font-bold text-gray-700">
                  January 1<sup>st</sup>
                </CardDescription>
              </CardHeader>

              <CardContent className="text-center py-6">
                
                {/* BALLOONS */}
                <div className="flex justify-center gap-5 mb-6">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [-10, -45, -10] }}
                      transition={{ repeat: Infinity, duration: 2 + i * 0.3 }}
                    >
                      <GiBalloons className="text-4xl sm:text-5xl text-pink-600 drop-shadow-lg" />
                    </motion.div>
                  ))}
                </div>

                {/* CAKE */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <FaBirthdayCake className="text-6xl sm:text-7xl text-orange-500 mx-auto drop-shadow-xl" />
                </motion.div>

                <p className="mt-4 text-lg font-semibold text-purple-800">
                  🎂 May your day be filled with joy, colors & smiles 🎂
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
