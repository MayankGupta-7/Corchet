import MakerStory from '../components/MakerStory';

export default function OurStory() {
  return (
    <div className="pt-8">
      <div className="max-w-container-max mx-auto px-gutter mb-8 text-center">
        <h1 className="font-display-lg text-display-lg text-primary">Our Story</h1>
        <p className="font-body-lg text-on-surface-variant mt-4 max-w-2xl mx-auto">
          The heritage and passion behind Rainbow Crochet.
        </p>
      </div>
      <MakerStory />
    </div>
  );
}
