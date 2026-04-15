// src/pages/Home.jsx
import Hero from '../components/sections/Hero';
import SocialProof from '../components/sections/SocialProof';
import ProblemStatement from '../components/sections/ProblemStatement';
import SolutionOverview from '../components/sections/SolutionOverview';
import HowItWorks from '../components/sections/HowItWorks';
import Features from '../components/sections/Features';
import UseCases from '../components/sections/UseCases';
import Testimonials from '../components/sections/Testimonials';
import PricingTeaser from '../components/sections/PricingTeaser';
import Integration from '../components/sections/Integration';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';
import background2 from '../assets/images/background2.png';

export default function Home() {
    return (
        <div style={{ overflowX: 'hidden' }}>
            <Hero />

            <div className="locked-bg-group" style={{ '--locked-bg-url': `url(${background2})` }}>
                <SocialProof />
                <ProblemStatement />
                <SolutionOverview />
                <HowItWorks />
            </div>

            <Features />
            <UseCases />
            <Testimonials />
            <PricingTeaser />
            <Integration />
            <FAQ />
            <FinalCTA />
        </div>
    );
}

