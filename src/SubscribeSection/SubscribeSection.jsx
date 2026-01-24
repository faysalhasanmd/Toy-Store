import Aos from "aos";
import React, { useEffect } from "react";
import Swal from "sweetalert2";

const SubscribeSection = () => {
  const SubscribeUser = (e) => {
    e.preventDefault();
    const email = e.target.email.value;

    if (!email) {
      Swal.fire({
        title: "Please enter your email address!",
        icon: "warning",
        confirmButtonColor: "#14b8a6", // teal
      });
      return;
    }

    Swal.fire({
      title: "Subscription Successful!",
      text: `Thanks for joining MovieMaster Pro, ${email}!`,
      icon: "success",
      confirmButtonColor: "#14b8a6",
    });

    e.target.reset();
  };

  useEffect(() => {
    Aos.init({ duration: 1200, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div
      data-aos="fade-up"
      className="relative bg-cover bg-center bg-no-repeat min-h-[70vh] flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 backdrop-blur-sm"></div>

      <div className="relative text-center text-white px-4 md:px-8 max-w-3xl">
        <h1
          data-aos="fade-down"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold mb-4 drop-shadow-md"
        >
          Stay Updated With
          <br className="hidden sm:block" />{" "}
          <span className="text-teal-400">MovieMaster Pro</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mb-8 text-sm sm:text-base md:text-lg text-gray-200 px-2"
        >
          Get the latest movie releases, top-rated picks, and exclusive updates
          delivered straight to your inbox.
        </p>

        <form
          data-aos="zoom-in"
          data-aos-delay="400"
          onSubmit={SubscribeUser}
          className="flex flex-col sm:flex-row items-center justify-center max-w-md sm:max-w-xl mx-auto gap-2"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            className="flex-1 w-full px-5 py-3 sm:py-4 bg-white lg:rounded-l-full md:rounded-l-full rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-teal-400 transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-teal-500 hover:bg-pink-400 hover:text-black hover:shadow-lg hover:shadow-teal-400/30 transition-all duration-300 text-white px-8 py-3 sm:py-4 rounded-full md:rounded-r-full lg:rounded-r-full font-semibold mb-6 sm:mb-0"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubscribeSection;
