import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Rating } from '@/features/TopCourses';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';


/* -------------------- Filter Sidebar -------------------- */
interface FilterSidebarProps {
    ratingFilter: number | null;
    onRatingChange: (rating: number | null) => void;
    chapterRanges: string[];
    selectedChapters: string[];
    onChapterChange: (chapter: string) => void;
    showMoreChapters: boolean;
    toggleShowMore: () => void;
    categories: string[];
    selectedCategories: string[];
    onCategoryChange: (cat: string) => void;
    priceRange: number[];
    onPriceChange: (val: number[]) => void;
    onSubmit: () => void;
    onReset: () => void; // <-- added
}

function FilterSidebar({
    ratingFilter,
    onRatingChange,
    chapterRanges,
    selectedChapters,
    onChapterChange,
    showMoreChapters,
    toggleShowMore,
    categories,
    selectedCategories,
    onCategoryChange,
    priceRange,
    onPriceChange,
    onSubmit,
    onReset,
}: FilterSidebarProps) {
    return (
        <aside className="hidden md:block">
            <Accordion type="multiple" collapsible className="w-full space-y-2">
                {/* Ratings */}
                <AccordionItem value="ratings">
                    <AccordionTrigger>Ratings</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-col space-y-2">
                            {[5, 4, 3, 2, 1].map((star) => (
                                <label
                                    key={star}
                                    className="flex cursor-pointer items-center gap-2 text-sm"
                                >
                                    <input
                                        type="radio"
                                        name="rating"
                                        value={star}
                                        checked={ratingFilter === star}
                                        onChange={() => onRatingChange(star)}
                                        className="accent-yellow-400"
                                    />
                                    <Rating rating={star} hideReviewsCount />
                                </label>
                            ))}
                            <button
                                onClick={() => onRatingChange(null)}
                                className="mt-3 text-xs text-blue-600 underline"
                            >
                                Clear filter
                            </button>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Chapters */}
                <AccordionItem value="chapters">
                    <AccordionTrigger>Number of Chapters</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-col space-y-2">
                            {chapterRanges
                                .slice(
                                    0,
                                    showMoreChapters ? chapterRanges.length : 5,
                                )
                                .map((range) => (
                                    <label
                                        key={range}
                                        className="flex cursor-pointer items-center gap-2 text-sm"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedChapters.includes(
                                                range,
                                            )}
                                            onChange={() =>
                                                onChapterChange(range)
                                            }
                                            className="accent-blue-500"
                                        />
                                        {range}
                                    </label>
                                ))}
                            {chapterRanges.length > 5 && (
                                <button
                                    onClick={toggleShowMore}
                                    className="mt-2 flex items-center text-xs text-blue-600 hover:underline"
                                >
                                    {showMoreChapters ? (
                                        <>
                                            Show less{' '}
                                            <ChevronUp className="ml-1 h-4 w-4" />
                                        </>
                                    ) : (
                                        <>
                                            See more{' '}
                                            <ChevronDown className="ml-1 h-4 w-4" />
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Price */}
                <AccordionItem value="price">
                    <AccordionTrigger>Price</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-col space-y-4">
                            <Slider
                                defaultValue={[0, 100]}
                                value={priceRange}
                                onValueChange={onPriceChange}
                                max={100}
                                step={5}
                            />
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Categories */}
                <AccordionItem value="category">
                    <AccordionTrigger>Category</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-col space-y-2">
                            {categories.map((cat) => (
                                <label
                                    key={cat}
                                    className="flex cursor-pointer items-center gap-2 text-sm"
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(
                                            cat,
                                        )}
                                        onChange={() => onCategoryChange(cat)}
                                        className="accent-blue-500"
                                    />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <div className="flex gap-2 mt-6">
                <Button onClick={onSubmit} className="flex-1">
                    Apply Filters
                </Button>
                <Button
                    onClick={onReset}
                    className="flex-1"
                    variant="destructive"
                >
                    Reset Filters
                </Button>
            </div>
        </aside>
    );
}

export default FilterSidebar;