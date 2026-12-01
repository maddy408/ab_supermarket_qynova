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
  const [enquirySubject, setEnquirySubject] = useState('');

  const handleEnquireSubject = (subject) => {
    setEnquirySubject(subject);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EA] text-[#454B46] overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <DepartmentsSection onSelectCategory={setSelectedDepartment} />
        <ComboOffersSection onEnquire={handleEnquireSubject} />
        <PopularShowcaseSection onSelectCategory={setSelectedDepartment} />
        <AboutSection />
        <WhyChooseUsSection />
        <GallerySection />
        <StoreLocationSection />
        <PaymentOptionsSection />
        <ContactSection prefilledSubject={enquirySubject} />
      </main>
      <Footer />
      <FloatingWhatsApp />

      {/* Interactive Category Detail Modal */}
      <DepartmentModal
        department={selectedDepartment}
        onClose={() => setSelectedDepartment(null)}
        onEnquire={handleEnquireSubject}
      />
    </div>
  );
};

export default Home;
