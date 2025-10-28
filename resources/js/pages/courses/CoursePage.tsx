import React, { useRef, useState } from 'react';

import { Rating } from '@/features/TopCourses';
import { Award, Dot, Globe, GraduationCap, Play } from 'lucide-react';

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
}

function CourseIntroduction({
    title,
    description,
    rating,
    reviews,
    hours,
    lectures,
    level,
    portfolioName,
    languages,
}: CoursePageProps) {
    return (
        <div className="w-full bg-gray-100 py-10">
            <div className="mx-auto max-w-7xl px-6">
                {/* Breadcrumb */}
                <nav className="mb-2 text-sm text-gray-500">
                    Home / Courses / {title}
                </nav>

                {/* Title */}
                <h1 className="mb-4 text-3xl font-bold text-black">{title}</h1>

                {/* Description */}
                <p className="mb-4 text-gray-700">{description}</p>

                {/* Rating and Stats */}
                <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <Rating rating={rating} reviews={reviews} />
                    </div>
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
        </>
    );
}

function Reviews() {
    return (
        <div>
            <h2 className="mb-2 text-2xl font-bold">Reviews</h2>
            <p className="text-gray-700">
                This section contains reviews for the course.
            </p>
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
            <div ref={descriptionRef} className="mb-10 border-b-1">
                <CourseDescription />
            </div>
            <div ref={instructorRef} className="mb-10 border-b-1">
                <InstructorInfo instructorPorfolioImage="/assets/course_page_portfolio_image_2.png" />
            </div>
            <div ref={syllabusRef} className="mb-10 border-b-1">
                <CourseSyllabus />
            </div>
            <div ref={reviewsRef} className="mb-10 border-b-1">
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
