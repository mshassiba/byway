import InstructorImage from '@/assets/become_an_instructor_image.png';
import { ArrowRight } from 'lucide-react';

function BecomeAnInstructor() {
  return (
    <section className="bg-white py-10 px-2 sm:px-4 md:px-6">
      <div className="mx-auto flex w-full max-w-[80%] flex-col items-center justify-between p-2 md:flex-row md:justify-between md:gap-6">
        {/* Left: Image */}
        <div className="w-full md:w-1/2 flex justify-start mb-6 md:mb-0">
          <img
            src={InstructorImage}
            alt="Become an Instructor"
            className="w-full max-w-[400px] md:max-w-[420px] object-contain"
          />
        </div>

        {/* Right: Text */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left min-w-0">
          <h2 className="text-2xl sm:text-3xl font-semibold text-black">
            Become an Instructor
          </h2>
          <div className="mt-3 w-full max-w-[90%]">
            <p className="text-gray-600 text-base leading-relaxed">
              Instructors from around the world teach millions of students on Byway. We provide the tools and skills to teach what you love.
            </p>
          </div>
          <button className="mt-5 rounded-md bg-black px-5 py-2.5 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700">
            Start Your Instructor Journey
            <ArrowRight className="ml-2 inline-block h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default BecomeAnInstructor;
