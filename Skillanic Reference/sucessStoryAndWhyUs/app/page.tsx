import { WhyChooseUs } from '@/components/WhyChooseUs';
import { SuccessStories } from '@/components/SuccessStories';
import { WhatOurAlumniSay } from '@/components/WhatOurAlumniSay';


export default function Home() {
  return (
    <main className="bg-white">
      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Success Stories Section */}
      <SuccessStories />

      {/* What Our Alumni Say Section */}
      <WhatOurAlumniSay />
    </main>
  );
}
