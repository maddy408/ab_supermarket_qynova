// frontend/src/pages/Home.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import DepartmentsSection from '../components/DepartmentsSection';
import ComboOffersSection from '../components/ComboOffersSection';
import PopularShowcaseSection from '../components/PopularShowcaseSection';
import AboutSection from '../components/AboutSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import GallerySection from '../components/GallerySection';
import StoreLocationSection from '../components/StoreLocationSection';
import PaymentOptionsSection from '../components/PaymentOptionsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import DepartmentModal from '../components/DepartmentModal';

const Home = () => {
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#35131D] overflow-x-clip">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <DepartmentsSection onSelectCategory={setSelectedDepartment} />
        <ComboOffersSection />
        <PopularShowcaseSection onSelectCategory={setSelectedDepartment} />
        <AboutSection />
        <WhyChooseUsSection />
        <GallerySection />
        <StoreLocationSection />
        <PaymentOptionsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />

      {/* Read-Only Category Showcase Modal */}
      <DepartmentModal
        department={selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
      />
    </div>
  );
};

export default Home;
