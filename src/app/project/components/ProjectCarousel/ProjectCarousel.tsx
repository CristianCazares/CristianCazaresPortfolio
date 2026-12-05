"use client";
import { useState } from "react";
import Image from "next/image";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import styles from "./projectCarousel.module.scss";
import CarouselItem from "@/lib/CarouselItem";

interface Props {
  carouselItems: CarouselItem[];
}

const ProjectCarousel = ({ carouselItems }: Props) => {
  const [carouselLegend, setCarouselLegend] = useState<string>(
    carouselItems[0].legend
  );
  const [carouselLegendAnimation, setCarouselLegendAnimation] =
    useState<string>("");
  const [carouselAutoPlay, setCarouselAutoPlay] = useState<boolean>(true);

  const handleCarouselLegendChange = async (index: number) => {
    setCarouselLegendAnimation(styles.slideOut);
    setTimeout(() => {
      setCarouselLegend(carouselItems[index].legend);
      setCarouselLegendAnimation(styles.slideIn);
    }, 100);
  };

  return (
    <div className={styles.container}>
      <div className={styles.legendContainer}>
        <h3 className={`${styles.legend} ${carouselLegendAnimation}`}>
          {carouselLegend}
        </h3>
      </div>
      <Carousel
        showThumbs={false}
        showStatus={false}
        autoPlay={carouselAutoPlay}
        infiniteLoop
        className={styles.carousel}
        onChange={(index) => handleCarouselLegendChange(index)}
        onSwipeStart={(e) => setCarouselAutoPlay(false)}
      >
        {carouselItems.map((item, i) => {
          return (
            <div key={`carouselImage${i}`}>
              <div className={styles.imageContainer}>
                <Image
                  alt={`carouselImage${i}`}
                  src={item.image}
                  sizes="(max-width: 1000px) 100vw, 1000px"
                  quality={100}
                  fill
                  className={styles.image}
                />
              </div>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
};

export default ProjectCarousel;
