import TestimonialIcon from '@/assets/testemonial_icon.svg';
import { testimonials } from '@/data/testimonials';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

function ArrowButton({
    onClick,
    icon,
}: {
    onClick: () => void;
    icon: React.ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            className="flex h-10 w-14 items-center justify-center bg-gray-500 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700"
        >
            {icon}
        </button>
    );
}

function TestimonialCard({
    text,
    name,
    speciality,
    image,
}: {
    text: string;
    name: string;
    speciality: string;
    image: string;
}) {
    return (
        <div className="mx-3 rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl">
            {/* SVG icon */}
            <div className="flex justify-start">
                <img
                    src={TestimonialIcon}
                    alt="testimonial icon"
                    className="h-8 w-8"
                />
            </div>

            {/* Text */}
            <p className="mt-4 text-base leading-relaxed text-gray-700">
                {text}
            </p>

            {/* Person info */}
            <div className="mt-6 flex items-center">
                <img
                    src={image}
                    alt={name}
                    className="mr-4 h-14 w-14 rounded-full border border-gray-200 object-cover"
                />
                <div>
                    <h4 className="font-semibold text-gray-800">{name}</h4>
                    <p className="text-sm text-gray-500">{speciality}</p>
                </div>
            </div>
        </div>
    );
}

function WhatOurCustomersSay() {
    const sliderRef = React.useRef<Slider | null>(null);

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1 } },
        ],
    };

    const next = () => sliderRef.current?.slickNext();
    const prev = () => sliderRef.current?.slickPrev();

    return (
        <div className="bg-gray-100 px-6 py-16">
            {/* Header with arrows on opposite side */}
            <div className="mx-auto mb-10 flex max-w-6xl items-center justify-between">
                <div>
                    <h2 className="text-3xl font-semibold text-gray-800">
                        What Our Customers Say
                    </h2>
                    <h3 className="text-xl font-light text-gray-600">
                        About Us
                    </h3>
                </div>

                {/* Arrow Buttons */}
                <div className="flex space-x-3">
                    <ArrowButton
                        onClick={prev}
                        icon={<ChevronLeft size={20} />}
                    />
                    <ArrowButton
                        onClick={next}
                        icon={<ChevronRight size={20} />}
                    />
                </div>
            </div>

            {/* Slider */}
            <div className="relative mx-auto max-w-6xl">
                <Slider ref={sliderRef} {...settings}>
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default WhatOurCustomersSay;
