import WorksClient from "./WorksClient";
import { getWorks } from "../../src/lib/actions";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { SITE_URL } from "@/src/lib/seo";

const pageTitle = "Our Works";
const description =
  "Explore Smart IoT System case studies, MyBOS fleet telemetry deployments, and industrial automation projects built by Kaluna Technology.";

export default async function WorksPage() {
  const initialWorks = await getWorks();

  const itemListNode = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/works#itemlist`,
    name: "Kaluna Technology Portfolio & Case Studies",
    numberOfItems: initialWorks.length,
    itemListElement: initialWorks
      .filter((work) => Boolean(work.slug))
      .map((work, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          "@id": `${SITE_URL}/works/${work.slug}#case-study`,
          name: work.title,
          description: work.desc,
          url: `${SITE_URL}/works/${work.slug}`,
          creator: { "@id": `${SITE_URL}/#organization` },
        },
      })),
  };

  return (
    <>
      <SectionPageJsonLd
        id="works-schema"
        path="/works"
        name={pageTitle}
        description={description}
        pageType="CollectionPage"
        mainEntityId={`${SITE_URL}/works#itemlist`}
        extraGraph={[itemListNode]}
      />
      <WorksClient initialWorks={initialWorks as any} />
    </>
  );
}