import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [loggedIn, setLoggedIn] = useState(false);

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Data Analytics",
      assignment: null, // Admin/Creator uploads official PDF here
      submissions: [], // Student submissions
      updates: [],
    },
  ]);
  

  const [grades, setGrades] = useState([]);
 


  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim()) setLoggedIn(true);
    else alert("Please enter your email!");
  };

  const handleLogout = () => {
    setEmail("");
    setLoggedIn(false);
  };
   

  // -------- ADMIN / CREATOR UPLOAD ASSIGNMENT ----------
  const uploadAssignmentPDF = (courseId) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/pdf";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        alert("File exceeds 5MB limit!");
        return;
      }

      const fileURL = URL.createObjectURL(file);
      const updatedCourses = courses.map((course) =>
        course.id === courseId
          ? { ...course, assignment: { fileName: file.name, fileURL } }
          : course
      );
      setCourses(updatedCourses);
      alert("Assignment PDF uploaded successfully!");
    };
    input.click();
  };

  // -------- STUDENT SUBMISSION ----------
  const submitAnswerPDF = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course.assignment) {
      alert("No assignment available for this course yet!");
      return;
    }

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/pdf";

    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) {
        alert("File exceeds 5MB limit!");
        return;
      }

      const fileURL = URL.createObjectURL(file);
      const newSubmission = {
        student: email,
        fileName: file.name,
        fileURL,
        timestamp: new Date().toLocaleString(),
      };

      const updatedCourses = courses.map((course) =>
        course.id === courseId
          ? { ...course, submissions: [...course.submissions, newSubmission] }
          : course
      );
      setCourses(updatedCourses);
      alert("Your answer PDF was submitted successfully!");
    };
    input.click();
  };

  // -------- INSTRUCTOR GRADING ----------
  const gradeSubmission = (courseId, studentEmail) => {
    const marks = prompt("Enter marks (out of 100):");
    if (!marks || isNaN(marks)) {
      alert("Please enter a valid number!");
      return;
    }
    const newGrade = { courseId, studentEmail, marks };
    setGrades((prev) => [...prev.filter(
      g => !(g.courseId === courseId && g.studentEmail === studentEmail)
    ), newGrade]);
    alert(`Graded ${studentEmail} with ${marks} marks.`);
  };

  // -------- ADMIN CREATE COURSE ----------
  const addCourse = () => {
    const name = prompt("Enter new course name:");
    if (!name) return;
    const newCourse = {
      id: courses.length + 1,
      name,
      assignment: null,
      submissions: [],
      updates: [],
    };
    setCourses([...courses, newCourse]);
    alert(`Course "${name}" added successfully!`);
  };

  // -------- CONTENT CREATOR ADD UPDATE ----------
  const addCourseUpdate = (courseId) => {
    const update = prompt("Enter course update or resource link:");
    if (!update) return;
    const updatedCourses = courses.map((course) =>
      course.id === courseId
        ? { ...course, updates: [...course.updates, update] }
        : course
    );
    setCourses(updatedCourses);
  };

  // -------- DASHBOARDS ----------
  const renderDashboard = () => {
    switch (role) {
      case "Admin":
        return (
          <>
            <h2>Admin Dashboard 🧑‍💼</h2>
            <button className="btn-action" onClick={addCourse}>
              ➕ Add New Course
            </button>
            <ul>
              {courses.map((c) => (
                <li key={c.id}>
                  <strong>{c.name}</strong>
                  {c.assignment ? (
                    <>
                      <p>📄 Assignment: {c.assignment.fileName}</p>
                      <a href={c.assignment.fileURL} download>
                        Download Assignment
                      </a>
                    </>
                  ) : (
                    <button
                      className="btn-small"
                      onClick={() => uploadAssignmentPDF(c.id)}
                    >
                      Upload Assignment PDF
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </>
        );

      case "Content Creator":
        return (
          <>
            <h2>Content Creator Dashboard 🧠</h2>
            {courses.map((c) => (
              <div key={c.id}>
                <h4>{c.name}</h4>
                <button
                  className="btn-small"
                  onClick={() => uploadAssignmentPDF(c.id)}
                >
                  Upload Assignment
                </button>
                <button
                  className="btn-small"
                  onClick={() => addCourseUpdate(c.id)}
                >
                  Add Update
                </button>
                {c.updates.length > 0 && (
                  <ul>
                    {c.updates.map((u, i) => (
                      <li key={i}>🔔 {u}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </>
        );

      case "Student":
        return (
          <>
            <h2>Student Dashboard 🎓</h2>
            <ul>
              {courses.map((c) => {
                const grade = grades.find(
                  (g) => g.courseId === c.id && g.studentEmail === email
                );
                return (
                  <li key={c.id}>
                    <strong>{c.name}</strong>
                    {c.assignment ? (
                      <>
                        <p>
                          📘 Assignment:{" "}
                          <a href={c.assignment.fileURL} download>
                            {c.assignment.fileName}
                          </a>
                        </p>
                        <button
                          className="btn-small"
                          onClick={() => submitAnswerPDF(c.id)}
                        >
                          📤 Upload Answer PDF
                        </button>
                      </>
                    ) : (
                      <p>No assignment available yet.</p>
                    )}
                    {grade && (
                      <p className="grade-display">
                        ✅ You scored <strong>{grade.marks}</strong>/100
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        );

      case "Instructor":
        return (
          <>
            <h2>Instructor Dashboard 🧑‍🏫</h2>
            {courses.map((c) => (
              <div key={c.id}>
                <h3>{c.name}</h3>
                {c.assignment ? (
                  <p>
                    📄 Assignment:{" "}
                    <a href={c.assignment.fileURL} download>
                      {c.assignment.fileName}
                    </a>
                  </p>
                ) : (
                  <p>No assignment uploaded yet.</p>
                )}

                {c.submissions.length > 0 ? (
                  <ul>
                    {c.submissions.map((s, i) => {
                      const grade = grades.find(
                        (g) =>
                          g.courseId === c.id &&
                          g.studentEmail === s.student
                      );
                      return (
                        <li key={i}>
                          {s.student} →{" "}
                          <a href={s.fileURL} download={s.fileName}>
                            {s.fileName}
                          </a>{" "}
                          {grade ? (
                            <span>✅ Graded: {grade.marks}/100</span>
                          ) : (
                            <button
                              className="btn-small"
                              onClick={() =>
                                gradeSubmission(c.id, s.student)
                              }
                            >
                              Grade
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p>No student submissions yet.</p>
                )}
              </div>
            ))}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`app-container ${
        loggedIn ? role.toLowerCase().replace(" ", "-") + "-bg" : "login-bg"
      }`}
    >
      {!loggedIn ? (
        <div className="login-card">
          <h1 className="portal-title">EduLMS Portal</h1>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="select-role"
            >
              <option>Student</option>
              <option>Instructor</option>
              <option>Admin</option>
              <option>Content Creator</option>
            </select>
            <button type="submit" className="btn-login">
              Sign In
            </button>
          </form>
        </div>
      ) : (
        <div className="dashboard">
          {renderDashboard()}
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
