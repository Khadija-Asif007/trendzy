export default function Contact() {
  return (
    <section className="max-w-lg mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
      <p className="text-gray-700 mb-6">
        Have questions, suggestions, or want to collaborate with us?  
        Drop us a message and we’ll get back to you soon!
      </p>
      <form className="flex flex-col space-y-4">
        <input type="text" placeholder="Your Name" className="p-3 border rounded-lg" />
        <input type="email" placeholder="Your Email" className="p-3 border rounded-lg" />
        <textarea placeholder="Your Message" rows={4} className="p-3 border rounded-lg"></textarea>
        <button className="bg-pink-500 text-white p-3 rounded-lg hover:bg-pink-600">Send Message</button>
      </form>
    </section>
  );
}
