import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import EventsSection from '@/components/EventsSection';
import UpcomingEvents from '@/components/UpcomingEvents';
import EducationSection from '@/components/EducationSection';
import ResearchReports from '@/components/ResearchReports';
import LeadershipDevelopment from '@/components/LeadershipDevelopment';
import ExperientialLearning from '@/components/ExperientialLearning';
import CustomisedSolutions from '@/components/CustomisedSolutions';
import ContactSection from '@/components/ContactSection';
import SocialFeed from '@/components/SocialFeed';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <EventsSection />
      <UpcomingEvents />
      <EducationSection />
      <ResearchReports />
      <LeadershipDevelopment />
      <ExperientialLearning />
      <CustomisedSolutions />
      <ContactSection />
      <SocialFeed />
      <Footer />
    </>
  );
}
