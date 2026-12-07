import { LuPackageCheck } from 'react-icons/lu';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { useEnquiry } from '@/app/EnquiryContext';
import { gseItems, inspectionItems, machines } from '@/data/content';
import { Seo } from '@/components/ui/Seo';
import NotFound from '@/pages/NotFound';

const products = [...machines, ...gseItems, ...inspectionItems];

export default function Product() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const { openEnquiry } = useEnquiry();

  if (!product) return <NotFound />;

  const parentPath = product.category === 'CNC machinery'
    ? '/infrastructure#machinery'
    : product.category === 'GHE / GSE'
      ? '/capabilities#ghe-gse'
      : '/infrastructure#inspection';
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: product.category, path: parentPath },
    { name: product.name, path: `/products/${product.slug}` },
  ];

  return (
    <>
      <Seo
        title={`${product.name} | Aero Platina Technologies`}
        description={product.text}
        path={`/products/${product.slug}`}
        image={product.image.src}
        crumbs={crumbs}
      />
      <PageHero title={product.name} intro={product.tag} crumbs={crumbs} />
      <Section id="product-details" labelledBy="product-details-title">
        <SectionHeading
          id="product-details-title"
          eyebrow={product.category}
          icon={LuPackageCheck}
          title="Product details"
          intro="Product information and specifications available from APT."
        />
        <div className="cx-product-page">
          <Reveal>
            <figure className="cx-product-figure">
              <ShapeImage image={product.image} shape="rounded" ratio="4 / 3" />
              <figcaption>{product.name}</figcaption>
            </figure>
          </Reveal>
          <Reveal direction="left">
            <article className="cx-product-info">
              <h3>Overview</h3>
              <p>{product.text}</p>
              <h3>Specifications</h3>
              <div className="cx-spec-table-wrap">
                <table className="cx-spec-table">
                  <tbody>
                    <tr>
                      <th scope="row">Category</th>
                      <td>{product.category}</td>
                    </tr>
                    <tr>
                      <th scope="row">Type / specification</th>
                      <td>{product.tag}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Button onClick={openEnquiry} magnetic>Request a quote</Button>
            </article>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
