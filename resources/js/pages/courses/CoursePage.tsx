import React, { useRef, useState } from 'react';

import { Rating } from '@/features/TopCourses';
import {
    Award,
    ChevronRight,
    Dot,
    Globe,
    GraduationCap,
    Play,
} from 'lucide-react';

import { course } from '@/data/coursePage';
import Footer from '@/features/Footer';
import TopCourses from '@/features/TopCourses';
import WhatOurCustomersSay from '@/features/WhatOurCustomersSay';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { syllabus } from '@/data/courseSyllabus';

import { reviewsData } from '@/data/reviews';

import FacebookIcon from '@/assets/facebook.svg';
import GithubIcon from '@/assets/github.svg';
import GoogleIcon from '@/assets/google.svg';
import MicrosoftIcon from '@/assets/microsoft-icon.svg';
import TwitterIcon from '@/assets/twitter-stroke-12.svg';

interface CoursePageProps {
    title: string;
    description: string;
    rating: number;
    reviews: number;
    hours: number;
    lectures: number;
    level: string;
    portfolioName: string;
    languages: string[];
    courseImage: string;
    price: number;
    oldPrice?: number;
    discount?: string;
}

export function CourseIntroduction({
    title,
    description,
    rating,
    reviews,
    hours,
    lectures,
    level,
    portfolioName,
    languages,
    courseImage,
    price,
    oldPrice,
    discount,
}: CoursePageProps) {
    const socialIcons = [
        { icon: FacebookIcon, alt: 'Facebook' },
        { icon: GithubIcon, alt: 'Github' },
        { icon: GoogleIcon, alt: 'Google' },
        { icon: TwitterIcon, alt: 'Twitter' },
        { icon: MicrosoftIcon, alt: 'Microsoft' },
    ];

    return (
        <div className="relative w-full bg-gray-100 pb-40 pt-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row">
                {/* Left Content */}
                <div className="flex-1">
                    {/* Breadcrumb */}
                    <nav className="mb-2 text-sm text-gray-500">
                        Home
                        <ChevronRight className="mx-1 inline text-black" />
                        Courses
                        <ChevronRight className="mx-1 inline text-black" />
                        {title}
                    </nav>

                    {/* Title */}
                    <h1 className="mb-4 text-3xl font-bold text-black">
                        {title}
                    </h1>

                    {/* Description */}
                    <p className="mb-6 text-gray-700">{description}</p>

                    {/* Rating and Stats */}
                    <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <Rating rating={rating} reviews={reviews} />
                        <div>{hours} Hours</div>
                        <div>{lectures} Lectures</div>
                        <div>{level}</div>
                    </div>

                    {/* Portfolio / Author */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700">
                        <div className="flex items-center gap-1">
                            <span className="cursor-pointer text-blue-600">
                                {portfolioName}
                            </span>
                            <Globe className="h-4 w-4 text-blue-600" />
                        </div>

                        {/* Languages */}
                        <div className="flex items-center gap-2">
                            {languages.map((lang) => (
                                <span
                                    key={lang}
                                    className="rounded-md bg-white px-2 py-1 text-xs text-gray-800"
                                >
                                    {lang}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Card */}
                <div className="relative w-full flex-shrink-0 lg:w-96">
                    <div className="absolute top-full mt-[-14rem] w-full">
                        <div className="flex flex-col gap-4 rounded-md border bg-white p-4 shadow-xl">
                            {/* Course Image */}
                            <img
                                src={courseImage}
                                alt={title}
                                className="h-48 w-full rounded-md object-cover"
                            />

                            {/* Price Section */}
                            <div className="flex items-baseline gap-2">
                                <span className="text-xl font-bold text-black">
                                    ${price}
                                </span>
                                {oldPrice && (
                                    <span className="text-gray-400 line-through">
                                        ${oldPrice}
                                    </span>
                                )}
                                {discount && (
                                    <span className="font-semibold text-green-600">
                                        {discount}% Off
                                    </span>
                                )}
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col gap-2">
                                <button className="w-full rounded-md bg-black py-2 text-white">
                                    Buy Now
                                </button>
                                <button className="w-full rounded-md border border-black bg-white py-2 text-black">
                                    Add to Cart
                                </button>
                            </div>

                            {/* Share Section */}
                            <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                                <span className="font-bold text-black">Share</span>
                                <div className="mt-2 flex space-x-3">
                                    {socialIcons.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:bg-gray-200"
                                        >
                                            <img
                                                src={item.icon}
                                                alt={item.alt}
                                                className="h-5 w-5"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}



function CourseDescription() {
    return (
        <>
            <div>
                <h2 className="mb-2 text-2xl font-bold">Course Description</h2>
                <p className="text-gray-700">
                    This interactive e-learning course will introduce you to
                    User Experience (UX) design, the art of creating products
                    and services that are intuitive, enjoyable, and
                    user-friendly. Gain a solid foundation in UX principles and
                    learn to apply them in real-world scenarios through engaging
                    modules and interactive exercises.
                </p>
            </div>
            <div className="my-6">
                <h2 className="mb-2 text-2xl font-bold">Certification</h2>
                <p className="text-gray-700">
                    At Byway, we understand the significance of formal
                    recognition for your hard work and dedication to continuous
                    learning. Upon successful completion of our courses, you
                    will earn a prestigious certification that not only
                    validates your expertise but also opens doors to new
                    opportunities in your chosen field.
                </p>
            </div>
        </>
    );
}

interface InstructorInfoProps {
    instructorPorfolioImage?: string;
}

export function InstructorInfo({
    instructorPorfolioImage,
}: InstructorInfoProps) {
    return (
        <div className="space-y-4 rounded-md bg-white p-4">
            {/* Instructor Title */}
            <div>
                <h2 className="text-xl font-bold">Instructor</h2>
                <h3 className="font-semibold text-blue-600">Ronald Richards</h3>
            </div>

            {/* Image + Icons */}
            <div className="flex items-stretch gap-4">
                {/* Image Column (left) */}
                <div className="flex-shrink-0">
                    <img
                        src={instructorPorfolioImage}
                        alt="Instructor"
                        className="h-24 w-24 rounded-full object-cover" // h-6 and w-6 ≈ 24px
                    />
                </div>
                {/* Icons Column (right) */}
                <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex items-center gap-2 text-gray-700">
                        <Award className="h-5 w-5 text-gray-500" />
                        <span>10+ Years Experience</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                        <GraduationCap className="h-5 w-5 text-gray-500" />
                        <span>200+ Courses Completed</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                        <Play className="h-5 w-5 text-gray-500" />
                        <span>Languages: English, Spanish, Arabic</span>
                    </div>
                </div>
            </div>

            {/* Paragraph */}
            <p className="text-sm text-gray-700">
                With over a decade of industry experience, Ronald brings a
                wealth of practical knowledge to the classroom. He has played a
                pivotal role in designing user-centric interfaces for renowned
                tech companies, ensuring seamless and engaging user experiences.
            </p>
        </div>
    );
}

export function CourseSyllabus() {
    return (
        <>
            <div className="mb-4">
                <h2 className="mb-4 text-2xl font-bold">Syllabus</h2>
                <Accordion
                    type="single"
                    collapsible
                    className="w-full space-y-2 divide-y divide-gray-200 rounded-md border px-4"
                >
                    {syllabus.map((chapter, idx) => (
                        <AccordionItem key={idx} value={`chapter-${idx}`}>
                            <AccordionTrigger className="flex items-center justify-between">
                                {/* Left side: arrow + chapter title */}
                                <div className="flex items-center gap-2">
                                    {/* <ChevronDown
                className="h-4 w-4 transition-transform duration-200 accordion-chevron"
              /> */}
                                    <span className="font-semibold">
                                        {chapter.chapterName}
                                    </span>
                                </div>

                                {/* Right side: total lessons & hours */}
                                <div className="ml-auto flex items-center gap-2 text-sm text-gray-500">
                                    <span>{chapter.totalLessons} Lessons</span>
                                    <Dot className="h-2 w-2" />
                                    <span>{chapter.totalHours} Hours</span>
                                </div>
                            </AccordionTrigger>

                            <AccordionContent className="space-y-2 pt-2 pb-2 pl-6">
                                {chapter.lessons.map((lesson, lidx) => (
                                    <div
                                        key={lidx}
                                        className="flex justify-between text-sm text-gray-700"
                                    >
                                        <span className="underline">
                                            {lesson.lessonName}
                                        </span>
                                        <span>{lesson.duration}</span>
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </>
    );
}

interface ReviewCardProps {
    user: string;
    portfolioImage: string;
    rating: number;
    date: string;
    text: string;
}

export function ReviewCard({
    user,
    portfolioImage,
    rating,
    date,
    text,
}: ReviewCardProps) {
    return (
        <div className="flex gap-4 rounded-md border bg-white p-4">
            {/* 1/4: User image and name side by side */}
            <div className="flex w-1/4 items-center gap-2">
                <img
                    src={portfolioImage}
                    alt={user}
                    className="h-12 w-12 rounded-full object-cover"
                />
                <span className="text-sm font-bold text-black">{user}</span>
            </div>

            {/* 3/4: Review info */}
            <div className="w-3/4">
                <div className="flex justify-between">
                    <div className="mb-1 flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9.049 3.927a1 1 0 011.902 0l2.09 4.26 4.71.685a1 1 0 01.555 1.708l-3.4 3.309.804 4.69a1 1 0 01-1.45 1.054l-4.211-2.215-4.211 2.215a1 1 0 01-1.45-1.054l.804-4.69-3.4-3.309a1 1 0 01.555-1.708l4.71-.685 2.09-4.26a1 1 0 011.902 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        ))}
                        <span className="ml-1 text-sm font-bold text-black">
                            {rating}
                        </span>
                    </div>
                    <div className="mb-2 text-xs text-gray-500">
                        Reviewed on {date}
                    </div>
                </div>
                <p className="text-sm text-gray-600">{text}</p>
            </div>
        </div>
    );
}

export function Reviews() {
    const { ratingSummary, reviews } = reviewsData;

    return (
        <div className="mb-none mt-6 flex flex-col gap-6 md:flex-row">
            {/* Left: Rating summary 1/4 */}
            <div className="w-full rounded-md bg-white p-4 md:w-1/4">
                <div className="mb-2 flex items-center gap-2">
                    <div className="flex items-center text-yellow-400">
                        {[...Array(1)].map((_, i) => (
                            <svg
                                key={i}
                                className="h-5 w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9.049 3.927a1 1 0 011.902 0l2.09 4.26 4.71.685a1 1 0 01.555 1.708l-3.4 3.309.804 4.69a1 1 0 01-1.45 1.054l-4.211-2.215-4.211 2.215a1 1 0 01-1.45-1.054l.804-4.69-3.4-3.309a1 1 0 01.555-1.708l4.71-.685 2.09-4.26a1 1 0 011.902 0z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        ))}
                        <span className="ml-1 text-sm font-bold text-black">
                            {ratingSummary.averageRating}
                        </span>
                    </div>
                </div>
                <div className="mb-4 text-sm text-gray-500">
                    {ratingSummary.totalRatings} ratings
                </div>

                {/* Breakdown */}
                <div className="space-y-2">
                    {ratingSummary.breakdown.map((b, idx) => (
                        <div
                            key={idx}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-1">
                                {/* Yellow stars first */}
                                {[...Array(b.stars)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="h-4 w-4 text-yellow-400"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M9.049 3.927a1 1 0 011.902 0l2.09 4.26 4.71.685a1 1 0 01.555 1.708l-3.4 3.309.804 4.69a1 1 0 01-1.45 1.054l-4.211-2.215-4.211 2.215a1 1 0 01-1.45-1.054l.804-4.69-3.4-3.309a1 1 0 01.555-1.708l4.71-.685 2.09-4.26a1 1 0 011.902 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                ))}
                                {[...Array(5 - b.stars)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="h-4 w-4 text-gray-300"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M9.049 3.927a1 1 0 011.902 0l2.09 4.26 4.71.685a1 1 0 01.555 1.708l-3.4 3.309.804 4.69a1 1 0 01-1.45 1.054l-4.211-2.215-4.211 2.215a1 1 0 01-1.45-1.054l.804-4.69-3.4-3.309a1 1 0 01.555-1.708l4.71-.685 2.09-4.26a1 1 0 011.902 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-sm text-gray-500">
                                {b.percent}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Review cards 3/4 */}
            <div className="flex w-full flex-col gap-4 md:w-3/4">
                {reviews.map((r, idx) => (
                    <ReviewCard key={idx} {...r} />
                ))}

                <div className="mt-4 flex justify-start">
                    <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-50">
                        View More Reviews
                    </button>
                </div>
            </div>
        </div>
    );
}

function CourseInfo() {
    const [activeTab, setActiveTab] = useState('description');

    const descriptionRef = useRef<HTMLDivElement>(null);
    const instructorRef = useRef<HTMLDivElement>(null);
    const syllabusRef = useRef<HTMLDivElement>(null);
    const reviewsRef = useRef<HTMLDivElement>(null);

    const handleScroll = (tab: string) => {
        setActiveTab(tab);
        let ref: React.RefObject<HTMLDivElement> | null = null;

        switch (tab) {
            case 'description':
                ref = descriptionRef;
                break;
            case 'instructor':
                ref = instructorRef;
                break;
            case 'syllabus':
                ref = syllabusRef;
                break;
            case 'reviews':
                ref = reviewsRef;
                break;
            default:
                ref = null;
        }

        if (ref?.current) {
            ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const buttonStyle =
        'px-4 py-2 border border-gray-200 rounded-md font-medium transition-colors';

    return (
        <div className="w-full bg-white p-6">
            {/* Tabs */}
            <div className="mb-6 flex flex-wrap gap-2">
                <button
                    className={`${buttonStyle} ${
                        activeTab === 'description' ? 'bg-gray-200' : 'bg-white'
                    }`}
                    onClick={() => handleScroll('description')}
                >
                    Description
                </button>
                <button
                    className={`${buttonStyle} ${
                        activeTab === 'instructor' ? 'bg-gray-200' : 'bg-white'
                    }`}
                    onClick={() => handleScroll('instructor')}
                >
                    Instructor
                </button>
                <button
                    className={`${buttonStyle} ${
                        activeTab === 'syllabus' ? 'bg-gray-200' : 'bg-white'
                    }`}
                    onClick={() => handleScroll('syllabus')}
                >
                    Syllabus
                </button>
                <button
                    className={`${buttonStyle} ${
                        activeTab === 'reviews' ? 'bg-gray-200' : 'bg-white'
                    }`}
                    onClick={() => handleScroll('reviews')}
                >
                    Reviews
                </button>
            </div>

            {/* Sections */}
            <div ref={descriptionRef} className="mb-10 border-b-1 md:w-4/7">
                <CourseDescription />
            </div>
            <div ref={instructorRef} className="mb-10 border-b-1 md:w-4/7">
                <InstructorInfo instructorPorfolioImage="/assets/course_page_portfolio_image_2.png" />
            </div>
            <div ref={syllabusRef} className="mb-10 border-b-1 md:w-4/7">
                <CourseSyllabus />
            </div>
            <div ref={reviewsRef} className="mb-10 border-b-0">
                <Reviews />
            </div>
        </div>
    );
}

export default function CoursePage() {
    return (
        <>
            <CourseIntroduction {...course} />
            <CourseInfo />
            <WhatOurCustomersSay />
            <TopCourses />
            <Footer />
        </>
    );
}
