// import { instructors } from '@/data/topInstructors';
import { cn } from '@/lib/utils'; 
import { Instructor as InstructorType } from '@/types/category';

// Instructor Card
const InstructorCard = ({
  image,
  name,
  speciality,
  rating,
  students,
}: {
  image: string;
  name: string;
  speciality: string;
  rating: number;
  students: number;
}) => {
  return (
    <div className="bg-white shadow-md p-4 rounded-md transition-all duration-300 transform hover:shadow-xl hover:scale-105">
      {/* Instructor Image */}
      <div className="mb-4">
        <img
          src={image}
          alt={name}
          className="w-[266px] h-[139px] object-cover rounded-lg"
        />
      </div>

      {/* Instructor Name */}
      <h3 className="text-center text-lg font-bold text-gray-800">{name}</h3>

      {/* Speciality */}
      <p className="text-center text-sm text-gray-500 mt-1">{speciality}</p>

      {/* Border Line */}
      <div className="my-3 border-t border-gray-300" />

      {/* Rating and Students */}
      <div className="flex justify-between items-center">
        {/* Rating */}
        <div className="flex items-center text-yellow-400">
          <svg
            className="w-5 h-5"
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
          <span className="ml-1 text-sm text-black font-bold">{rating}</span>
        </div>

        {/* Students */}
        <p className="text-xs text-gray-700">{students} students</p>
      </div>

      {/* Flex line with alignments */}
      {/* <div className="flex justify-between items-center mt-3">
        <div className="text-sm font-semibold text-gray-700">See Courses</div>
        <div className="text-sm font-semibold text-blue-600">View Profile</div>
      </div> */}
    </div>
  );
};

interface TopInstructorsProps {
  className?: string;
  instructors: InstructorType[];
}

function TopInstructors({ className, instructors }: TopInstructorsProps) {
  return (
    <div className={cn('bg-white px-6 py-10', className)}>
      {/* Header section */}
      <div className="mx-auto max-w-6xl mb-6 flex items-center justify-between">
        <h6 className="text-xl font-semibold text-gray-800">Top Instructors</h6>
        <div className="cursor-pointer text-sm font-semibold text-blue-600 transition-colors duration-300 hover:text-blue-400">
          See All
        </div>
      </div>

      {/* Instructor grid */}
      <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl">
        {instructors.map((instructor, index) => (
          <InstructorCard key={index} {...instructor} />
        ))}
      </div>
    </div>
  );
}

export default TopInstructors;
