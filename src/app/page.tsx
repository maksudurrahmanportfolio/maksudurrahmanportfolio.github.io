import { About } from "@/components/About";
import { Awards } from "@/components/Awards";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Moments } from "@/components/Moments";
import { Projects } from "@/components/Projects";
import { Publication } from "@/components/Publication";
import { Research } from "@/components/Research";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";
import { buildStructuredData, serializeJsonLd } from "@/lib/structured-data";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Research />
        <Publication />
        <Projects />
        <div className={`${styles.details} surface-light`}>
          <div className={`wrap grid ${styles.detailsGrid}`}>
            <Skills />
            <Education />
            <Leadership />
            <Awards />
          </div>
        </div>
        <Moments />
        <Contact />
        <BackToTop />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData()) }}
      />
    </>
  );
}
