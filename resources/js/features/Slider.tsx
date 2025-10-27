import { slidesData } from '@/data/slides';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

function SlideCard({
    title,
    description,
    buttonText,
    imgSrc
}: {
    title: string;
    description: string;
    buttonText: string;
    imgSrc: string;
}) {
    return (
        <div className="flex h-120 w-full overflow-hidden rounded-lg bg-white">
            {/* Text Section (Left) */}
            <div className="flex w-1/2 flex-col items-start justify-center p-6 ms-18">
                <h1 className="mb-4 text-2xl font-bold">{title}</h1>
                <p className="mb-4 text-gray-700">{description}</p>
                <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                    {buttonText}
                </button>
            </div>

            {/* Image Section (Right) */}
            <div className="flex w-1/2 items-center justify-center p-6">
                <img
                    src={imgSrc}
                    alt={title}
                    className="max-h-full max-w-full object-contain"
                />
            </div>
        </div>
    );
}

function Slider() {
    return (
        <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            loop={true}
            autoplay={{
                delay: 10000, // 10 seconds on each slide
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
            }}
            speed={300} // 1 second transition
            spaceBetween={30}
        >
            {slidesData.map((slide, index) => (
                <SwiperSlide key={index}>
                    <SlideCard {...slide} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default Slider;
