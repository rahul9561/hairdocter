import React, {
  useEffect,
  useState,
} from "react";
import { Link } from "react-router-dom";

import API from "../../api/api";

const AdminPanel = () => {

  const [blogs, setBlogs] =
    useState([]);

  const [appointments, setAppointments] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [showBlogModal, setShowBlogModal] =
    useState(false);

    const [contacts, setContacts] = useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      description: "",
      image: "",
      category: "",
    });

  // =========================
  // GET BLOGS
  // =========================
  const fetchBlogs = async () => {

    try {

      const res = await API.get(
        "/blogs"
      );

      setBlogs(res.data.blogs);

    } catch (error) {

      console.log(error);

    }

  };




  const fetchContacts =
    async () => {

      try {

        const res = await API.get(
          "/contacts"
        );

        setContacts(
          res.data.contacts || []
        );

      } catch (error) {

        console.log(error);

      }

    };
  // =========================
  // GET APPOINTMENTS
  // =========================
  const fetchAppointments =
    async () => {

      try {

        const res = await API.get(
          "/appointments"
        );

        setAppointments(
          res.data.appointments || []
        );

      } catch (error) {

        console.log(error);

      }

    };


const deleteAppointment = async (id) => {

    try {
        await API.delete(
            `/appointments/${id}`
        );
        fetchAppointments();
    }
        catch (error) {
            console.log(error);
        }
};

  // =========================
  // CREATE BLOG
  // =========================
  const createBlog = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await API.post(
        "/blogs",
        formData
      );

      setFormData({
        title: "",
        description: "",
        image: "",
        category: "",
      });

      setShowBlogModal(false);

      fetchBlogs();

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // DELETE BLOG
  // =========================
  const deleteBlog = async (id) => {

    try {

      await API.delete(
        `/blogs/${id}`
      );

      fetchBlogs();

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchBlogs();

    fetchAppointments();

    fetchContacts();

  }, []);

  return (
    <div className="bg-black text-white min-h-screen mt-20 p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">

        <div>

          <h1 className="text-4xl font-black">
            Admin Panel
          </h1>

          <p className="text-zinc-400 mt-2">
            Manage Blogs &
            Appointments
          </p>

        </div>

        <button
          onClick={() =>
            setShowBlogModal(true)
          }
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold"
        >
          + Create Blog
        </button>

      </div>

      {/* DASHBOARD CARDS */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-zinc-400 text-sm">
            Total Blogs
          </h2>

          <h1 className="text-4xl font-black mt-3">
            {blogs.length}
          </h1>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-zinc-400 text-sm">
            Appointments
          </h2>

          <h1 className="text-4xl font-black mt-3">
            {appointments.length}
          </h1>

        </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-zinc-400 text-sm">
            Total Contacts inquiries
          </h2>

          <h1 className="text-4xl font-black mt-3">
            {contacts.length}
          </h1>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-zinc-400 text-sm">
            Admin Status
          </h2>

          <h1 className="text-2xl font-black mt-3 text-green-400">
            Active
          </h1>

        </div>

      </div>

      {/* BLOG TABLE */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-10">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">
            Blogs
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-zinc-800 text-left">

                <th className="py-4">
                  Image
                </th>

                <th className="py-4">
                  Title
                </th>

                <th className="py-4">
                  Category
                </th>

                <th className="py-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {blogs.map((blog) => (

                <tr
                  key={blog._id}
                  className="border-b border-zinc-800"
                >

                  <td className="py-4">

                    <img
                      src={blog.image}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />

                  </td>

                  <td className="py-4">
                    {blog.title}
                  </td>

                  <td className="py-4">
                    {blog.category}
                  </td>

                  <td className="py-4">

                    <button
                      onClick={() =>
                        deleteBlog(
                          blog._id
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Appointments INQUIRIES */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">


              <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">
            Appointments
          </h2>
            <Link to="/admin-panel/create-appointment" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-semibold">
          Create Appointments
        </Link>

        </div>
       

       

        <div className="space-y-4">

          {appointments.map(
            (appointment) => (

              <div
                key={appointment._id}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-5"
              >

                <div className="flex items-center justify-between">

                <h1 className="font-bold text-lg">
                  {
                    appointment.name
                  }
                </h1>

                <p className="text-zinc-400 mt-2">
                  {
                    appointment.email
                  }
                </p>

                <p className="text-zinc-400">
                  {
                    appointment.phone
                  }
                </p>

                <p className="text-zinc-400">
                  {
                    appointment.service
                  }
                </p>

                <button onClick={() => deleteAppointment(appointment._id)} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg">
                    Delete
                </button>
</div>
              </div>

            )
          )}

        </div>

      </div>

       {/* CONTACT INQUIRIES */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl mt-6 p-6">

        <h2 className="text-2xl font-bold mb-6">
          Contact Inquiries
        </h2>

        <div className="space-y-4">

          {contacts.map(
            (contact) => (

              <div
                key={contact._id}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-5"
              >

                <h1 className="font-bold text-lg">
                  {
                    contact.name
                  }
                </h1>

                <p className="text-zinc-400 mt-2">
                  {
                    contact.email
                  }
                </p>

                <p className="text-zinc-400">
                  {
                    contact.phone
                  }
                </p>
                 <p className="text-zinc-400">
                  {
                    contact.message
                  }
                </p>

              </div>

            )
          )}

        </div>

      </div>

      {/* CREATE BLOG MODAL */}
      {showBlogModal && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-lg">

            <div className="flex items-center justify-between mb-6">

              <h1 className="text-3xl font-black">
                Create Blog
              </h1>

              <button
                onClick={() =>
                  setShowBlogModal(
                    false
                  )
                }
                className="text-zinc-400 text-2xl"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={createBlog}
              className="space-y-5"
            >

              <input
                type="text"
                placeholder="Blog Title"
                value={
                  formData.title
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title:
                      e.target
                        .value,
                  })
                }
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none"
                required
              />

              <textarea
                placeholder="Description"
                value={
                  formData.description
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description:
                      e.target
                        .value,
                  })
                }
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none h-32"
                required
              />

              <input
                type="text"
                placeholder="Image URL"
                value={
                  formData.image
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    image:
                      e.target
                        .value,
                  })
                }
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none"
              />

              <input
                type="text"
                placeholder="Category"
                value={
                  formData.category
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category:
                      e.target
                        .value,
                  })
                }
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-bold"
              >

                {loading
                  ? "Creating..."
                  : "Create Blog"}

              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminPanel;