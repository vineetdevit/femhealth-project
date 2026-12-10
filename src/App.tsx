import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PillarsMarquee } from './components/PillarsMarquee';
import { Philosophy } from './components/Philosophy';
import { Programs } from './components/Programs';
import { CareFinderQuiz } from './components/CareFinderQuiz';
import { CycleExplorer } from './components/CycleExplorer';
import { Team } from './components/Team';
import { JournalFeed } from './components/JournalFeed';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('1:1 Support');
  const [bookingNotes, setBookingNotes] = useState('');

  function openBookingModal(program = '1:1 Support', notes = '') {
    setSelectedProgram(program);
    setBookingNotes(notes);
    setBookingOpen(true);
  }

  return (
    <>
      <Navbar onOpenBooking={(program) => openBookingModal(program)} />
      <main>
        <Hero onOpenBooking={(program) => openBookingModal(program)} />
        <PillarsMarquee />
        <Philosophy />
        <Programs onOpenBooking={(program) => openBookingModal(program)} />
        <CareFinderQuiz
          onSelectRecommendation={(program, summary) =>
            openBookingModal(program, summary)
          }
        />
        <CycleExplorer />
        <Team onOpenBooking={(program) => openBookingModal(program)} />
        <JournalFeed />
        <FAQSection onOpenBooking={(program) => openBookingModal(program)} />
      </main>
      <Footer onOpenBooking={(program) => openBookingModal(program)} />
      <BookingModal
        isOpen={bookingOpen}
        initialProgram={selectedProgram}
        initialNotes={bookingNotes}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}

export default App;
