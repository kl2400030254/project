// Add this inside your StudentDashboard component

return (
  <div className="p-8 bg-gray-50 min-h-screen">
    <h2 className="text-2xl font-semibold mb-4">Available Courses</h2>

    {courses.map((course) => (
      <div
        key={course.id}
        className="bg-white shadow-md rounded-lg p-4 mb-4 flex justify-between items-center"
      >
        <div>
          <h3 className="text-lg font-bold text-blue-700">{course.title}</h3>
          <p className="text-gray-600">{course.description}</p>
          <p className="text-sm text-gray-400">Created by: {course.createdBy}</p>
        </div>

        {!enrolledCourses.includes(course.id) ? (
          <button
            onClick={() => handleEnroll(course.id)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Enroll
          </button>
        ) : (
          <span className="text-green-600 font-semibold">Enrolled</span>
        )}
      </div>
    ))}

    {/* Show assignments only if enrolled */}
    <div className="mt-8">
      <h2 className="text-xl font-semibold">Your Assignments</h2>
      {enrolledCourses.length === 0 ? (
        <p className="text-gray-600 mt-2">
          Enroll in a course to view and upload assignments.
        </p>
      ) : (
        <p className="text-gray-700 mt-2">
          You can now upload assignments for your enrolled courses.
        </p>
      )}
    </div>
  </div>
);
