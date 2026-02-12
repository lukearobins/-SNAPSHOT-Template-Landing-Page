import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroB from './HeroB';
import VideoSection from './VideoSection';
import PatientReviews from './PatientReviews';
import SmileGallery from './SmileGallery';
import Offer from './Offer';
import FAQ from './FAQ';
import Modal from './Modal';
import VideoTestimonials from './VideoTestimonials';
import ValueProps from './ValueProps';

const LandingPageB: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen font-sans selection:bg-brandCTA selection:text-white bg-brandBackground">
      <Navbar onCtaClick={openModal} />
      
      <main>
        <section id="home">
          <HeroB onCtaClick={openModal} />
        </section>

        <section id="video" className="bg-brandBackground pb-12 pt-0 mt-[-1rem]">
          <VideoSection />
        </section>

        <section id="benefits" className="py-24 bg-brandBackground">
          <div className="container mx-auto px-4">
            <ValueProps />
          </div>
        </section>

        <section id="reviews" className="bg-dark-accent py-24 border-y border-gold/10">
          <PatientReviews />
        </section>

        <section id="results" className="py-24 bg-brandBackground">
          <SmileGallery />
        </section>

        <section id="the-process" className="py-24 bg-brandBackground border-t border-gold/10">
          <div className="container mx-auto px-4">
            <Offer onCtaClick={openModal} />
          </div>
        </section>

        <section id="faqs" className="py-24 bg-dark-accent border-y border-gold/10">
          <div className="container mx-auto px-4">
            <FAQ />
            <div className="mt-16 text-center">
               <button 
                onClick={openModal}
                className="bg-brandCTA text-white px-10 py-5 rounded-2xl font-tight font-bold hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-brandCTA/20"
              >
                Book My Appointment
              </button>
            </div>
          </div>
        </section>

        <section id="video-reviews">
          <VideoTestimonials onCtaClick={openModal} />
        </section>

        <section id="get-started" className="py-32 bg-brandBackground relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brandPrimary/5 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-5xl md:text-7xl font-tight font-semibold tracking-tight mb-12 text-white leading-tight">
                Ready To Grow Your <span className="font-serif italic text-brandPrimary">Business?</span>
              </h2>
              <button 
                onClick={openModal}
                className="bg-brandCTA text-white px-12 py-6 rounded-2xl text-2xl font-tight font-bold hover:scale-[1.05] transition-all active:scale-95 shadow-2xl shadow-brandCTA/30"
              >
                Book My Appointment Now
              </button>
            </div>
          </div>
        </section>
      </main>

      <Modal isOpen={isModalOpen} onClose={closeModal} variant="b" />
    </div>
  );
};

export default LandingPageB;