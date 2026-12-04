import { LuArrowLeft } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { Button } from '@/components/ui/Button';
import { BackgroundArt } from '@/components/ui/BackgroundArt';
import { PAGE_SEO } from '@/data/seo';
import { GEAR_MARK } from '@/data/images';

export default function NotFound() {
  return (
    <>
      <Seo {...PAGE_SEO.notFound} noindex />
      <section className="notfound">
        <BackgroundArt variant="all" />
        <div className="container notfound__inner">
          <img src={GEAR_MARK.src} alt="" width={96} height={96} className="notfound__gear" />
          <p className="eyebrow">Error 404</p>
          <h1>This page is off the flight plan</h1>
          <p>The page you are looking for does not exist or may have moved.</p>
          <Button to="/" icon={<LuArrowLeft />}>
            Back to Home
          </Button>
        </div>
      </section>
    </>
  );
}
