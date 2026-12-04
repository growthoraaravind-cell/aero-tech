import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { PAGE_SEO } from '@/data/seo';
import { CONTACT } from '@/data/contact';

interface Props {
  kind: 'privacy' | 'terms';
}

/** SHORT PLACEHOLDER TEXT. Have your legal adviser review and replace before launch. */
export default function Legal({ kind }: Props) {
  const isPrivacy = kind === 'privacy';
  const seo = isPrivacy ? PAGE_SEO.privacy : PAGE_SEO.terms;
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: title, path: seo.path },
  ];
  return (
    <>
      <Seo {...seo} crumbs={crumbs} />
      <PageHero title={title} intro="Placeholder text. Last updated for the website launch." crumbs={crumbs} />
      <Section>
        <div className="prose">
          {isPrivacy ? (
            <>
              <h2>Information we collect</h2>
              <p>
                When you submit an enquiry we receive the name, email address, phone number and message you provide. We use this only to respond to your
                enquiry and to manage our business relationship with you.
              </p>
              <h2>How enquiries are processed</h2>
              <p>
                Enquiries are sent to {CONTACT.companyName} through a third-party form or email delivery service. We do not sell your information.
              </p>
              <h2>Contact</h2>
              <p>
                Questions about this policy can be sent to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
            </>
          ) : (
            <>
              <h2>Use of this website</h2>
              <p>
                The content of this website is provided for general information about {CONTACT.companyName}. Specifications, capabilities and images are
                indicative and may change without notice.
              </p>
              <h2>Intellectual property</h2>
              <p>
                Logos, text and images belong to {CONTACT.companyName} or the respective customers and partners, and may not be reproduced without permission.
              </p>
              <h2>Contact</h2>
              <p>
                For any questions please write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
              </p>
            </>
          )}
        </div>
      </Section>
    </>
  );
}
