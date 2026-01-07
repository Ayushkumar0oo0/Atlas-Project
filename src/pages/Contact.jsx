import React from 'react';

const Contact = () => {
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };

  return (
    <section className="px-4 py-24 mx-auto max-w-7xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Contact Us
      </h2>

      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg p-8">
        <form action={handleFormSubmit} className="flex flex-col gap-4">
          <div>
            <input
              type="text"
              required
              autoComplete="off"
              placeholder="Enter your name"
              name="username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              required
              autoComplete="off"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <textarea
              rows="6"
              placeholder="Enter your message"
              name="message"
              required
              autoComplete="off"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            value="send"
            className="w-full px-6 py-3 text-white font-bold bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;