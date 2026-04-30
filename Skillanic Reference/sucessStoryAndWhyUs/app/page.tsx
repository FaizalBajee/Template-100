import { WhyChooseUs } from '@/components/WhyChooseUs';
import { SuccessStories } from '@/components/SuccessStories';

export default function Home() {
  return (
    <main className="bg-white">
      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Success Stories Section */}
      <SuccessStories />
    </main>
  );
}
