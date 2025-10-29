// import { categories } from '@/data/topCategories';
import { Category as CategoryType } from '@/types/category';

function TopCategories({ categories = [] }: { categories: CategoryType[] }) {
    return (
        <div className="bg-white px-6 py-10">
            {/* Main container with white background */}
            <div className="mx-auto max-w-6xl mb-6 flex items-center justify-between">
                <h6 className="text-xl font-semibold text-gray-800">
                    Top Categories
                </h6>
                <div className="cursor-pointer text-sm font-semibold text-blue-600 transition-colors duration-300 hover:text-blue-400">
                    See All
                </div>
            </div>
            {/* Category grid */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-4">
                {categories.map((category, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center rounded-lg border border-gray-300 bg-white p-6 text-center shadow-lg"
                    >
                        {/* Icon */}
                        <div className="mb-3">
                            <img
                                src={category.icon}
                                alt={category.title}
                                className="h-[100px] w-[100px]"
                            />
                        </div>

                        {/* Name */}
                        <h3 className="text-lg font-semibold text-gray-800">
                            {category.name}
                        </h3>

                        {/* Courses */}
                        <p className="mt-1 text-sm text-gray-500">
                            {category.courses}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TopCategories;
