import { useEnquiry } from '@/app/EnquiryContext';
import { BackgroundArt } from '@/components/ui/BackgroundArt';
import { Button } from '@/components/ui/Button';

interface Props {
  headline: string;
  text: string;
}

export function CommitmentBand({ headline, text }: Props) {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="si-commitment" aria-labelledby="si-commitment-title">
      <BackgroundArt variant="gear" />
      <div className="container si-commitment__inner">
        <p className="si-commitment__eyebrow">Our Commitment</p>
        <h2 id="si-commitment-title">{headline}</h2>
        <p className="si-commitment__text">{text}</p>
        <Button onClick={openEnquiry} variant="secondary" magnetic>Request a Quote</Button>
      </div>
    </section>
  );
}
