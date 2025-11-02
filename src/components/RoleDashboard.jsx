import { useState } from "react";

export default function RoleDashboard({ title, actions, courses = [] }) {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [assignmentFile, setAssignmentFile] = useState(null);

  // Function to handle enrollment
  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
      alert("✅ You have successfully enrolled in this course!");
    } else {
      alert("⚠️ Already enrolled in this course.");
    }
  };

  // Function to handle assignment submission
  const handleAssignmentSubmit = (e) => {
    e.preventDefault();

    if (!selectedCourse) {
      alert("Please select a course first.");
      return;
    }

    if (!enrolledCourses.includes(selectedCourse)) {
      alert("⚠️ You must enroll in this course before submitting assignments!");
      return;
    }

    if (assignmentFile && assignmentFile.size > 5 * 1024 * 1024) {
      alert("❌ File too large! Please upload a PDF less than 5MB.");
      return;
    }

    alert(`📄 Assignment submitted for course ID: ${selectedCourse}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">{title} Dashboard</h2>

      {/* Common role actions */}
      <ul className="space-y-3 mb-6">
        {actions.map((action, index) => (
          <li key={index} className="p-4 bg-white shadow rounded">
            {action}
          </li>
        ))}
      </ul>

      {/* Only for students */}
      {title === "Student" && (
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Available Courses</h3>
          <ul className="space-y-3 mb-4">
            {courses.map((course) => (
              <li key={course.id} className="p-4 border rounded flex justify-between items-center">
                <div>
                  <p className="font-semibold">{course.title}</p>
                  <p className="text-sm text-gray-600">{course.description}</p>
                </div>
                <button
                  onClick={() => handleEnroll(course.id)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Enroll
                </button>
              </li>
            ))}
          </ul>

          <h3 className="text-xl font-semibold mb-3">Submit Assignment</h3>
          <form onSubmit={handleAssignmentSubmit} className="space-y-3">
            <select
              value={selectedCourse || ""}
              onChange={(e) => setSelectedCourse(Number(e.target.value))}
              className="border rounded p-2 w-full"
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setAssignmentFile(e.target.files[0])}
              className="w-full border p-2 rounded"
            />

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Submit Assignment
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
