import React, {
  useEffect,
  useState,
} from "react";

import {
  Clock,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import API from "../api/api";

import heroblog from "../assets/bloghero.png";

const BlogPage = () => {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [blogs, setBlogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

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

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchBlogs();

  }, []);

  // =========================
  // DYNAMIC CATEGORIES
  // =========================
  const categories = [
    "All",

    ...new Set(
      blogs.map(
        (blog) => blog.category
      )
    ),
  ];

  // =========================
  // FILTER BLOGS
  // =========================
  const filteredBlogs =
    activeCategory === "All"
      ? blogs
      : blogs.filter(
          (blog) =>
            blog.category ===
            activeCategory
        );

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-20 pt-36">

        <div className="absolute inset-0">

          <img
            src={heroblog}
            alt="Hair Concepts Blog"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/85 to-black" />

        </div>

        <div className="relative mx-auto max-w-5xl text-center">

          <span className="mb-6 inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-6 py-2.5 text-sm font-semibold tracking-widest text-orange-400">
            HAIR CONCEPTS BLOG
          </span>

          <h1 className="text-5xl font-black leading-tight tracking-tighter md:text-6xl lg:text-7xl text-orange-600">

            Insights, Trends &
            Hair Restoration

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">

            Expert guides, treatment
            comparisons, lifestyle tips,
            recovery advice, and healthy
            scalp routines.

          </p>

        </div>

      </section>

      {/* CATEGORY FILTER */}
      <section className="sticky top-0 z-50 border-b border-zinc-800 bg-black/95 backdrop-blur-lg">

        <div className="mx-auto max-w-7xl px-6 py-5">

          <div className="flex flex-wrap justify-center gap-3">

            {categories.map((cat) => (

              <button
                key={cat}
                onClick={() =>
                  setActiveCategory(cat)
                }
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-orange-500 text-black"
                    : "border border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-orange-500 hover:text-white"
                }`}
              >

                {cat}

              </button>

            ))}

          </div>

        </div>

      </section>

      {/* BLOG GRID */}
      <section className="px-6 py-16">

        <div className="mx-auto max-w-7xl">

          {loading ? (

            <div className="text-center text-zinc-400">
              Loading blogs...
            </div>

          ) : filteredBlogs.length === 0 ? (

            <div className="text-center text-zinc-400">
              No blogs found
            </div>

          ) : (

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {filteredBlogs.map(
                (blog) => (

                  <div
                    key={blog._id}
                    className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500"
                  >

                    {/* IMAGE */}
                    <div className="relative h-56 overflow-hidden">

                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-1 text-xs font-medium text-orange-400 backdrop-blur-md">

                        {blog.category}

                      </div>

                    </div>

                    {/* CONTENT */}
                    <div className="p-7">

                      <div className="mb-4 flex items-center gap-4 text-xs text-zinc-500">

                        <span>
                          {new Date(
                            blog.createdAt
                          ).toDateString()}
                        </span>

                        <span className="flex items-center gap-1">

                          <Clock className="h-3 w-3" />

                          5 min

                        </span>

                      </div>

                      <h3 className="mb-3 text-xl font-bold leading-tight transition-colors group-hover:text-orange-400">

                        {blog.title}

                      </h3>

                      <p className="mb-6 text-[15px] text-zinc-400 line-clamp-3">

                        {blog.description}

                      </p>

                      <Link
                        to={`/blog/${blog._id}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-orange-400 transition-all group-hover:gap-3"
                      >

                        Read Full Article

                        <ArrowRight className="h-4 w-4" />

                      </Link>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="bg-zinc-950 px-4 sm:px-6 py-14 md:py-20">

        <div className="mx-auto max-w-2xl text-center">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">

            Never Miss an Update

          </h2>

          <p className="mt-3 text-xs sm:text-sm md:text-base text-zinc-400 leading-relaxed">

            Subscribe for expert hair care
            tips and latest treatment news.

          </p>

          <div className="mx-auto mt-8 flex max-w-md">

            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-l-2xl border border-zinc-700 bg-zinc-900 px-4 md:px-6 py-3 md:py-4 text-xs sm:text-sm md:text-base outline-none focus:border-orange-500"
            />

            <button className="rounded-r-2xl bg-orange-500 px-4 sm:px-6 md:px-8 text-xs sm:text-sm md:text-base font-semibold hover:bg-orange-600 transition">

              Subscribe

            </button>

          </div>

        </div>

      </section>

    </div>
  );
};

export default BlogPage;