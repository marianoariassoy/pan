"use client";

import { useState, useEffect } from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import Loader from "@/components/loading";
import Link from "next/link";

interface data {
  id: number;
  image: string;
  text: string;
  title: string;
  slug: string;
}

export default function Hero() {
  const [data, setData] = useState<data[]>([]);
  const [loading, setLoading] = useState(true);
  const apiURL = "https://marianoarias.soy/works/pan/api/comunidad";

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch(apiURL);
        if (!res.ok) throw new Error("Error al obtener datos de productos");
        const data = await res.json();
        setData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [apiURL]);

  if (data.length === 0) return null;

  const indicators = (index = 0) => (
    <div className="  indicator cursor-pointer text-white hover:bg-black/70 transition-all font-medium w-6 h-6 rounded-full bg-brown-dark flex justify-center items-center text-sm">
      {index + 1}
    </div>
  );

  return (
    <section>
      {loading ? (
        <div>
          <Loader />
        </div>
      ) : (
        <Slide
          autoplay={true}
          infinite={true}
          transitionDuration={500}
          arrows={true}
          indicators={indicators}
          prevArrow={
            <span className="absolute -translate-x-2  -bottom-12 hover:text-brown text-brown-dark ransition-opacity duration-200 fa-solid fa-chevron-left z-50"></span>
          }
          nextArrow={
            <span className="absolute -bottom-12 left-6 hover:text-brown text-brown-dark transition-opacity duration-200 fa-solid fa-chevron-right"></span>
          }
        >
          {data.map((item, index) => (
            <div key={index} className="h-full w-full flex flex-col gap-y-4">
              <Link href={`/comunidad/${item.slug}`}>
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full aspect-square md:aspect-5/3 object-cover hover:opacity-80 transition-opacity duration-200"
                />
              </Link>
              <div className="flex gap-4 text-brown-dark">
                <div className="w-12 md:w-24 h-2 bg-red translate-y-2 text-medium shrink-0" />
                <div className="text-base">
                  <h2 className="font-bold">{item.title}</h2>
                </div>
              </div>
            </div>
          ))}
        </Slide>
      )}
    </section>
  );
}
