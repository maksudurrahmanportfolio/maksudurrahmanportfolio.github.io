import { doiUrl, person, profiles, publication } from "@/content/profile";
import { absoluteUrl } from "./urls";

/**
 * schema.org JSON-LD for the home page: the Person and the ScholarlyArticle, built from the content file.
 */
export function buildStructuredData() {
  const home = absoluteUrl("/");
  const personId = `${home}#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        alternateName: person.formalName,
        jobTitle: person.jobTitle,
        worksFor: { "@type": "Organization", name: person.employer },
        alumniOf: { "@type": "CollegeOrUniversity", name: person.university },
        address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: person.countryCode },
        email: `mailto:${person.email}`,
        url: home,
        image: absoluteUrl("/img/portrait-2x3-900.jpg"),
        sameAs: [profiles.linkedin.href, profiles.github.href, profiles.scholar.href],
      },
      {
        "@type": "ScholarlyArticle",
        "@id": `${home}#publication`,
        headline: publication.title,
        name: publication.title,
        author: publication.authors.map((author) =>
          author.isSelf ? { "@id": personId } : { "@type": "Person", name: author.name },
        ),
        datePublished: String(publication.year),
        publisher: { "@type": "Organization", name: publication.publisher },
        pagination: publication.pages.replace("–", "-"),
        identifier: { "@type": "PropertyValue", propertyID: "DOI", value: publication.doi },
        sameAs: doiUrl(publication.doi),
      },
    ],
  };
}

/** Serialises JSON-LD for a <script> element, escaping "<" so the payload cannot close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
