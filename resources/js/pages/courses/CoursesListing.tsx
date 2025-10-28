
import { Button } from '@/components/ui/button';
import PaginationBar from '@/features/PaginationBar';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { courses } from '@/data/topCourses';
import Footer from '@/features/Footer';
import Navbar from '@/features/Navbar';
import { CourseCard } from '@/features/TopCourses';
import React, { useState } from 'react';
import { ListFilter } from 'lucide-react';
import FilterSidebar from '@/features/CourseFilterSidebar';
import TopInstructors from '@/features/TopInstructors';
import TopCourses from '@/features/TopCourses';


/* -------------------- Course List -------------------- */
interface CourseListProps {
    ratingFilter: number | null;
}

function CourseList({ ratingFilter }: CourseListProps) {
    // frontend filter for testing purposes
    const filtered = ratingFilter
        ? courses.filter((c) => c.rating === ratingFilter)
        : courses;

    if (filtered.length === 0) {
        return (
            <div className="py-10 text-center text-gray-500">
                No courses found.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, index) => (
                <CourseCard key={index} {...course} />
            ))}
        </div>
    );
}

/* -------------------- Main Page -------------------- */
export default function CourseListing() {
    const [sortBy, setSortBy] = useState('popularity');
    const [ratingFilter, setRatingFilter] = useState<number | null>(null);
    const [chapterRanges] = useState(
        Array.from({ length: 10 }, (_, i) => `${i * 5 + 1}-${i * 5 + 5}`),
    );
    const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
    const [showMoreChapters, setShowMoreChapters] = useState(false);
    const [categories] = useState([
        'Design',
        'Development',
        'Marketing',
        'Finance',
    ]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<number[]>([0, 100]);
    const [currentPage, setCurrentPage] = useState(1);
    const [showSidebar, setShowSidebar] = useState(true);

    const handleChapterChange = (chapter: string) =>
        setSelectedChapters((prev) =>
            prev.includes(chapter)
                ? prev.filter((c) => c !== chapter)
                : [...prev, chapter],
        );

    const handleCategoryChange = (cat: string) =>
        setSelectedCategories((prev) =>
            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
        );

    const handleFilterSubmit = () => {
        console.log('Filters:', {
            ratingFilter,
            selectedChapters,
            selectedCategories,
            priceRange,
            sortBy,
            page: currentPage,
        });
    };

    const handleResetFilters = () => {
        setRatingFilter(null);
        setSelectedChapters([]);
        setSelectedCategories([]);
        setPriceRange([0, 100]);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        handleFilterSubmit();
    };

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-white">
                {/* Header */}
                <header className="w-full bg-white py-10 shadow-sm">
                    <div className="mx-auto max-w-7xl px-6 text-start">
                        <h1 className="text-3xl font-bold text-black">
                            Design Courses
                        </h1>
                        <p className="mt-3 font-bold text-black">
                            All Development Courses
                        </p>
                    </div>
                </header>

                {/* Filter + Sort */}
                <section className="bg-white py-6">
                    <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
                        <Button
                            variant="outline"
                            className="w-full sm:w-auto flex items-center justify-center"
                            onClick={() => setShowSidebar(!showSidebar)}
                        >
                            <ListFilter className="mr-1 h-5 w-5" />
                            Filter
                        </Button>

                        <div className="flex w-full sm:w-auto items-center gap-2 mt-2 sm:mt-0">
                            <span className="text-sm text-gray-600 whitespace-nowrap">
                                Sort By
                            </span>
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="w-full sm:w-[180px]">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="popularity">
                                        Most Popular
                                    </SelectItem>
                                    <SelectItem value="rating">
                                        Highest Rated
                                    </SelectItem>
                                    <SelectItem value="newest">
                                        Newest
                                    </SelectItem>
                                    <SelectItem value="priceLowHigh">
                                        Price: Low to High
                                    </SelectItem>
                                    <SelectItem value="priceHighLow">
                                        Price: High to Low
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </section>

                {/* Main Layout */}
                <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                    {showSidebar && (
                        <FilterSidebar
                            ratingFilter={ratingFilter}
                            onRatingChange={setRatingFilter}
                            chapterRanges={chapterRanges}
                            selectedChapters={selectedChapters}
                            onChapterChange={handleChapterChange}
                            showMoreChapters={showMoreChapters}
                            toggleShowMore={() =>
                                setShowMoreChapters(!showMoreChapters)
                            }
                            categories={categories}
                            selectedCategories={selectedCategories}
                            onCategoryChange={handleCategoryChange}
                            priceRange={priceRange}
                            onPriceChange={setPriceRange}
                            onSubmit={handleFilterSubmit}
                            onReset={handleResetFilters}
                        />
                    )}

                    {/* Courses List */}
                    <main className="col-span-1 md:col-span-3">
                        <CourseList ratingFilter={ratingFilter} />

                        {/* Pagination */}
                        <div className="mt-10 flex justify-center">
                            <PaginationBar
                                currentPage={currentPage}
                                totalPages={10}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    </main>
                </div>
            </div>
            <TopInstructors className="bg-gray-100" />
            <TopCourses />
            <Footer />
        </>
    );
}

