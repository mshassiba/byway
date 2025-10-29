// import { courses } from '@/data/topCourses';
import { Coursee as CourseType } from '@/types/category';


export const Rating = ({ rating, reviews, hideReviewsCount }: {rating: number, reviews: number, hideReviewsCount: boolean}) => {
  return (
    <div className="flex items-center mt-2">
      {/* Rating Stars */}
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            className={`w-5 h-5 ${index < rating ? "text-yellow-400" : "text-gray-300"}`}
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

      {/* Rating Count */}
      { !hideReviewsCount && <p className="ml-2 text-sm text-gray-500">({reviews} ratings)</p>}
    </div>
  );
};


export const CourseCard = ({
  image,
  title,
  author,
  rating,
  reviews,
  hours,
  lectures,
  level,
  price,
}: {
  image: string;
  title: string;
  author: string;
  rating: number;
  reviews: number;
  hours: number;
  lectures: number;
  level: string;
  price: string;
}) => {
  return (
    <div className="bg-white shadow-md p-4 rounded-md transition-all duration-300 transform hover:shadow-xl hover:scale-105">
      {/* Course Image */}
      <div className="mb-4">
        <img
          src={image}
          alt={title}
          className="w-[266px] h-[139px] object-cover rounded-lg"
        />
      </div>

      {/* Course Title */}
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>

      {/* Author Name */}
      <p className="text-sm text-gray-500 mt-1">By {author}</p>

      {/* Rating Component */}
      <Rating rating={rating} reviews={reviews} hideReviewsCount={false} />

      {/* Course Details */}
      <p className="text-sm text-gray-600 mt-3">{hours} Total Hours. {lectures} Lectures. {level}</p>

      {/* Price */}
      <p className="text-xl font-semibold text-gray-900 mt-3">{price}</p>
    </div>
  );
};

function TopCourses({ courses = [] }: { courses: CourseType[] }) {
  return (
    <div className="bg-white px-6 py-10">
      {/* Header section */}
      <div className="mx-auto max-w-6xl mb-6 flex items-center justify-between">
        <h6 className="text-xl font-semibold text-gray-800">Top Courses</h6>
        <div className="cursor-pointer text-sm font-semibold text-blue-600 transition-colors duration-300 hover:text-blue-400">
          See All
        </div>
      </div>

      {/* Category grid */}
      <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl rounded-md">
        {courses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
    </div>
  );
}

export default TopCourses;
