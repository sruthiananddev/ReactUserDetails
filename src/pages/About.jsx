function About() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6">
        About ReactPro
      </h2>

      <p className="text-gray-600 max-w-3xl mx-auto text-center">
       This application showcases how React Router enables seamless navigation
        between pages while maintaining a clean and scalable component structure.
      </p>

      <div className="max-w-3xl mx-auto mt-8">
       

     

        <h3 className="text-xl font-semibold mt-6 mb-2">Technologies We Use</h3>
        <ul className="list-disc list-inside text-gray-600">
          <li>React & React Router</li>
          <li>JavaScript (ES6+)</li>
          <li>Axios for API communication</li>
          <li>Bootstrap & Tailwind CSS for responsive UI</li>
        </ul>
      </div>
    </div>
  );
}
export default About;