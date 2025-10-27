import EducationImage from '@/assets/transform_your_life_through_education_image.png';
import { ArrowRight } from 'lucide-react';

function TransformYourLifeThroughYourEducation() {
  return (
    <section className="bg-white py-10 px-2 sm:px-4 md:px-6">
      <div className="mx-auto flex w-full max-w-[80%] flex-col items-center justify-between p-2 md:flex-row-reverse md:justify-between md:gap-6">
        {/* Right: Image */}
        <div className="w-full md:w-1/2 flex justify-end mb-6 md:mb-0">
          <img
            src={EducationImage}
            alt="Transform Your Life Through Education"
            className="w-full max-w-[400px] md:max-w-[420px] object-contain"
          />
        </div>

        {/* Left: Text */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left min-w-0">
          <h2 className="text-2xl sm:text-3xl font-semibold text-black">
            Transform your life through education
          </h2>
          <div className="mt-3 w-full max-w-[90%]">
            <p className="text-gray-600 text-base leading-relaxed">
              Learners around the world are launching new careers, advancing in their fields, and enriching their lives.
            </p>
          </div>
          <button className="mt-5 rounded-md bg-black px-5 py-2.5 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700">
            Checkout Courses
            <ArrowRight className="ml-2 inline-block h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default TransformYourLifeThroughYourEducation;
