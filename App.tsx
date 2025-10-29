
import React from 'react';
import Header from './components/Header';

const App: React.FC = () => {
  const ServiceCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-gray-100 p-8 rounded-lg shadow-sm text-center">
      <div className="text-4xl text-indigo-500 mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <div className="bg-gray-50 text-gray-800 font-sans leading-normal tracking-tight">
      <Header />

      <main>
        {/* Hero Section */}
        <section
          className="relative h-screen flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 text-center text-white p-4">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
              Dynamic & Interactive
            </h1>
            <p className="text-lg md:text-2xl font-light max-w-2xl mx-auto">
              Scroll down to experience a navigation menu that responds to your every move.
            </p>
          </div>
        </section>

        {/* Content Sections */}
        <section id="about" className="py-24 px-4 container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8">About This Demo</h2>
          <p className="max-w-3xl mx-auto text-center text-lg text-gray-600 leading-relaxed">
            This demonstration showcases a modern navigation bar built with React, TypeScript, and Tailwind CSS. The header is initially transparent and elegantly transforms as you scroll down the page, providing a seamless and visually appealing user experience. Hover effects on menu items further enhance interactivity. This approach ensures the navigation is always accessible without compromising the aesthetic of a full-screen hero image.
          </p>
        </section>

        <section id="services" className="py-24 px-4 bg-white">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">Features</h2>
            <div className="grid md:grid-cols-3 gap-10">
              <ServiceCard 
                icon="✨" 
                title="Scroll Awareness" 
                description="The navigation bar changes its background and text color on scroll for optimal visibility." 
              />
              <ServiceCard 
                icon="🖱️" 
                title="Hover Effects" 
                description="Menu items feature subtle and clean hover animations, improving user interaction." 
              />
              <ServiceCard 
                icon="📱" 
                title="Responsive Design" 
                description="Built with a mobile-first approach to ensure a great experience on all screen sizes." 
              />
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-24 px-4 container mx-auto">
             <h2 className="text-4xl font-bold text-center mb-16">Placeholder Content</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img src={`https://picsum.photos/600/400?random=${i+1}`} alt={`Portfolio item ${i+1}`} className="w-full h-48 object-cover" />
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2">Project Title {i+1}</h3>
                            <p className="text-gray-600">This is a placeholder description for a portfolio item. More content can be added here.</p>
                        </div>
                    </div>
                ))}
             </div>
        </section>

        <section id="contact" className="py-24 px-4 bg-gray-800 text-white">
            <div className="container mx-auto text-center">
                <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
                <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                    This is a fictional contact section. For more information, feel free to explore the code that generates this page.
                </p>
                <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300">
                    Contact Us
                </button>
            </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        <p>&copy; 2024 Interactive Menu Demo. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
