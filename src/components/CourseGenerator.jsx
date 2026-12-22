
import { useEffect, useState } from "react";

const API_URL = "https://dummyjson.com/products?limit=30";

const CourseGenerator = () => {
    const [courses, setCourses] = useState([]);
    const [course, setCourse] = useState(null);

    // Fetch API Data
    useEffect(() => {

        async function fetchCourses() {
            try {
                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("API fetching failed");
                }

                const data = await response.json();

                setCourses(data.products);

                if (data.products.length > 0) {
                    const randomCourse =
                        data.products[
                        Math.floor(Math.random() * data.products.length)
                        ];

                    setCourse(randomCourse);
                }

            } catch (error) {
                console.error("Failed to fetch courses:", error);
            }
        }

        fetchCourses();

    }, []);

    // Generate Random Course
    const generateCourse = () => {
        if (courses.length === 0) return;

        const randomIndex = Math.floor(
            Math.random() * courses.length
        );

        setCourse(courses[randomIndex]);
    };

    // Copy Course Details
    const copyCourse = () => {
        if (!course) return;

        const courseDetails = `
Course Name: ${course.title}
Description: ${course.description}
Category: ${course.category}
Price: $${course.price}
Rating: ${course.rating}
        `;

        navigator.clipboard.writeText(courseDetails);
    };

    return (
        <section className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

            <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Random Course Generator
                </h1>

                {course && (
                    <div className="space-y-4">

                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-52 object-cover rounded-xl"
                        />

                        <h2 className="text-2xl font-semibold">
                            {course.title}
                        </h2>

                        <p className="text-gray-600">
                            {course.description}
                        </p>

                        <p>
                            <strong>Category:</strong> {course.category}
                        </p>

                        <p>
                            <strong>Price:</strong> ${course.price}
                        </p>

                        <p>
                            <strong>Rating:</strong> ⭐ {course.rating}
                        </p>

                    </div>
                )}

                <div className="flex gap-3 mt-6">

                    <button
                        onClick={generateCourse}
                        className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Generate Course
                    </button>

                    <button
                        onClick={copyCourse}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                    >
                        Copy Course
                    </button>

                </div>

            </div>
        </section>
    );
};

export default CourseGenerator;
