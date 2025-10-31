import React, { useState } from "react";
import Navbar from "../components/Navbar";
import InstructorSidebar from "../components/InstructorSidebar";

const InstructorDashboard = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "React Advanced Course",
      category: "Web Development",
      price: 799,
      enrollments: 34,
    },
    {
      id: 2,
      title: "Java Spring Boot Pro",
      category: "Backend",
      price: 999,
      enrollments: 21,
    },
  ]);

  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setNewCourse({ ...newCourse, [e.target.name]: e.target.value });
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    const id = courses.length + 1;
    setCourses([...courses, { id, ...newCourse, enrollments: 0 }]);
    setNewCourse({ title: "", category: "", price: "", description: "" });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const totalEarnings = courses.reduce(
    (sum, c) => sum + c.price * c.enrollments,
    0
  );

  return (
    <div className="flex">
      <InstructorSidebar />

      <div className="flex-1 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="p-8">
          {/* Dashboard Header */}
          <h2 className="text-3xl font-bold text-blue-600 mb-6">Instructor Dashboard</h2>

          {/* Stats Summary */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white shadow p-6 rounded-lg text-center">
              <h3 className="text-lg text-gray-600">Total Courses</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {courses.length}
              </p>
            </div>
            <div className="bg-white shadow p-6 rounded-lg text-center">
              <h3 className="text-lg text-gray-600">Total Enrollments</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {courses.reduce((sum, c) => sum + c.enrollments, 0)}
              </p>
            </div>
            <div className="bg-white shadow p-6 rounded-lg text-center">
              <h3 className="text-lg text-gray-600">Earnings</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">
                ₹{totalEarnings.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Course Management Section */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold">My Courses</h3>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + Add New Course
            </button>
          </div>

          {/* Courses Table */}
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-blue-50">
                <tr>
                  <th className="py-3 px-4 border-b">Title</th>
                  <th className="py-3 px-4 border-b">Category</th>
                  <th className="py-3 px-4 border-b">Price</th>
                  <th className="py-3 px-4 border-b">Enrollments</th>
                  <th className="py-3 px-4 border-b text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 border-b">{c.title}</td>
                    <td className="py-3 px-4 border-b">{c.category}</td>
                    <td className="py-3 px-4 border-b">₹{c.price}</td>
                    <td className="py-3 px-4 border-b">{c.enrollments}</td>
                    <td className="py-3 px-4 border-b text-right">
                      <button className="text-blue-600 hover:underline mr-3">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add New Course Modal */}
          {showAddForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h3 className="text-xl font-semibold mb-4 text-blue-600">
                  Add New Course
                </h3>
                <form onSubmit={handleAddCourse}>
                  <input
                    name="title"
                    type="text"
                    placeholder="Course Title"
                    value={newCourse.title}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                    required
                  />
                  <input
                    name="category"
                    type="text"
                    placeholder="Category"
                    value={newCourse.category}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                    required
                  />
                  <input
                    name="price"
                    type="number"
                    placeholder="Price"
                    value={newCourse.price}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                    required
                  />
                  <textarea
                    name="description"
                    placeholder="Description"
                    value={newCourse.description}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                  />
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 border rounded hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
