// pages/index.tsx
import Head from "next/head";
import Image from "next/image";
import Card from "../components/common/Card";

import Pill from "@/components/pill";
import { FILTERS, HERO_BG, PROPERTYLISTINGSAMPLE } from "../constants";
import { useEffect, useState } from "react";
import { tryCatch } from "@/utils/utils";
import axios from "axios";

export default function Home() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProperties = async () => {
      const [data] = await tryCatch(axios.get("/api/properties"))
      
      if(!data) return setLoading(false)

      setProperties(data.data)
      setLoading(false)
    }

    fetchProperties()
  }, [])

  return (
    <>
      <Head>
        <title>ALX Listing App</title>
      </Head>

      <main className="flex flex-col">
        <section className="relative h-[500px] w-full">
          <Image
            src={HERO_BG}
            alt="Hero Background"
            layout="fill"
            fill
            objectFit="cover"
            className="brightness-75"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center px-4 text-center">
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              Find your favorite place here!
            </h1>
            <p className="text-lg text-white sm:text-2xl">
              The best prices for over 2 million properties worldwide.
            </p>
          </div>
        </section>

        <section className="px-4 mt-8 sm:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {FILTERS.map((filter) => (
              <Pill key={filter} label={filter} />
            ))}
          </div>
        </section>

        {/* Listing Section */}
        <section className="px-4 mt-10 sm:px-8">
          <h2 className="mb-6 text-2xl font-semibold text-center">
            Explore Amazing Places
          </h2>
          <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 lg:grid-cols-3 sm:grid-cols-2">
            {PROPERTYLISTINGSAMPLE.map((listing, index) => (
              <Card key={index} {...listing} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
