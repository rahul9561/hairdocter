import React, {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  Clock,
  ArrowRight,
} from "lucide-react";

import API from "../api/api";

export default function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] =
    useState(null);

  const [relatedBlogs, setRelatedBlogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // GET SINGLE BLOG
  // =========================
  const fetchBlog = async () => {

    try {

      const res = await API.get(
        `/blogs/${id}`
      );

      setBlog(res.data.blog);

    } catch (error) {

      console.log(error);

    }

  };

  // =========================
  // GET RELATED BLOGS
  // =========================
  const fetchRelatedBlogs =
    async () => {

      try {

        const res = await API.get(
          "/blogs"
        );

        const filtered =
          res.data.blogs
            .filter(
              (item) =>
                item._id !== id
            )
            .slice(0, 3);

        setRelatedBlogs(filtered);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  useEffect(() => {

    window.scrollTo(0, 0);

    fetchBlog();

    fetchRelatedBlogs();

  }, [id]);

  // =========================
  // LOADING
  // =========================
  if (loading) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center mt-10 justify-center">

        Loading...

      </div>
    );

  }

  // =========================
  // NO BLOG FOUND
  // =========================
  if (!blog) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        Blog not found

      </div>
    );

  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative h-[420px] overflow-hidden">

        <img
          src={blog.image}
          alt={blog.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center px-6">

          <Link
            to="/blog"
            className="mb-6 inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition"
          >

            <ArrowLeft className="h-4 w-4" />

            Back to Blog

          </Link>

          <h1 className="max-w-4xl text-3xl font-black leading-tight md:text-6xl">

            {blog.title}

          </h1>

          <div className="mt-6 flex items-center gap-5 text-sm text-zinc-300">

            <span>
              {new Date(
                blog.createdAt
              ).toDateString()}
            </span>

            <span className="flex items-center gap-1">

              <Clock className="h-4 w-4" />

              5 min read

            </span>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <section className="px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 md:p-12">

            <p className="text-base leading-8 text-zinc-300 md:text-lg whitespace-pre-line">

              {blog.description}

            </p>

            <div className="mt-10 border-t border-zinc-800 pt-8">

              <h3 className="mb-4 text-2xl font-bold text-orange-500">

                Hair Concepts Expert Advice

              </h3>

              <p className="leading-8 text-zinc-400">

                Early diagnosis and
                personalized treatment
                planning are the keys to
                successful hair restoration.
                Consult a certified hair
                cosmetologist for accurate
                scalp evaluation and
                long-term results.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* RELATED BLOGS */}
      <section className="px-6 pb-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">

              Explore More

            </p>

            <h2 className="mt-3 text-3xl font-black md:text-5xl">

              Other Blogs

            </h2>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {relatedBlogs.map(
              (item) => (

                <div
                  key={item._id}
                  className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500"
                >

                  <div className="relative h-56 overflow-hidden">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  </div>

                  <div className="p-6">

                    <div className="mb-4 flex items-center gap-4 text-xs text-zinc-500">

                      <span>
                        {new Date(
                          item.createdAt
                        ).toDateString()}
                      </span>

                      <span className="flex items-center gap-1">

                        <Clock className="h-3 w-3" />

                        5 min

                      </span>

                    </div>

                    <h3 className="mb-4 text-xl font-bold leading-tight group-hover:text-orange-400 transition">

                      {item.title}

                    </h3>

                    <Link
                      to={`/blog/${item._id}`}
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

        </div>

      </section>

    </div>
  );
}