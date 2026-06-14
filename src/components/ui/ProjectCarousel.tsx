"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

import livroMagico1 from "@/img/livro-magico-1.png";
import livroMagico2 from "@/img/livro-magico-2.png";
import livroMagico3 from "@/img/livro-magico-3.png";
import minhaArte1 from "@/img/minha-arte-1.png";
import minhaArte2 from "@/img/minha-arte-2.png";
import minhaArte3 from "@/img/minha-arte-3.png";
import rifanet1 from "@/img/rifanet-1.png";
import rifanet2 from "@/img/rifanet-2.png";
import rifanet3 from "@/img/rifanet-3.png";
import rifanet4 from "@/img/rifanet-4.png";

type ProjectId = "livro-magico" | "rifanet" | "minha-arte";

interface ProjectCarouselProps {
  project: ProjectId;
  title: string;
}

const projectImages: Record<ProjectId, StaticImageData[]> = {
  "livro-magico": [livroMagico1, livroMagico2, livroMagico3],
  rifanet: [rifanet1, rifanet2, rifanet3, rifanet4],
  "minha-arte": [minhaArte1, minhaArte2, minhaArte3],
};

export default function ProjectCarousel({
  project,
  title,
}: ProjectCarouselProps) {
  const images = projectImages[project];
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <div className="project-carousel">
      <Image
        src={images[activeIndex]}
        alt={`${title}, tela ${activeIndex + 1} de ${images.length}`}
        className="project-carousel-image"
        sizes="(max-width: 720px) calc(100vw - 4rem), 460px"
        priority={project === "livro-magico" && activeIndex === 0}
      />

      <button
        type="button"
        className="carousel-control carousel-control-previous"
        onClick={showPrevious}
        aria-label={`Mostrar tela anterior de ${title}`}
      >
        ‹
      </button>
      <button
        type="button"
        className="carousel-control carousel-control-next"
        onClick={showNext}
        aria-label={`Mostrar próxima tela de ${title}`}
      >
        ›
      </button>

      <div className="carousel-footer">
        <div className="carousel-dots" aria-label={`Telas de ${title}`}>
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={`carousel-dot${index === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Mostrar tela ${index + 1} de ${title}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
        <span className="carousel-counter">
          {activeIndex + 1} / {images.length}
        </span>
      </div>
    </div>
  );
}
