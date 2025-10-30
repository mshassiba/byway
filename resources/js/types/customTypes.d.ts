export interface Category {
  id: number;
  name: string;
  icon: string;
  courses: string;
}

export interface Instructor {
  id: number;
  image: string;
  name: string;
  speciality: string;
  rating: number;
  students: number;
}

export interface Course {
  image: string;
  title: string;
  author: string;
  rating: number;
  reviews: number;
  hours: number;
  lectures: number;
  level: string;
  price: string;
}

export interface Statistic {
  value: number;
  description: string;
}