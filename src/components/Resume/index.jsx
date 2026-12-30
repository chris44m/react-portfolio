import { useEffect, useState } from "react";
import pdfEs from "../../assets/CV_Christian_Arias_ES.pdf";
import pdfEn from "../../assets/CV_Christian_Arias_EN.pdf";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import 'react-pdf/dist/Page/TextLayer.css';
import { useLang } from "../../i18n/useLang";
import "./index.scss";


pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const files = {
  es: { href: pdfEs, download: 'CV_Christian_Arias_ES.pdf' },
  en: { href: pdfEn, download: 'CV_Christian_Arias_EN.pdf' },
};

const pageWidth = () => Math.min(820, window.innerWidth - 48);

const Resume = () =>{
  const { lang, t: { cv, loadingCv } } = useLang();
  const main = files[lang];
  const other = files[lang === 'es' ? 'en' : 'es'];
  const [numPages, setNumPages] = useState(null);
  const [width, setWidth] = useState(pageWidth);

  useEffect(() => {
    const onResize = () => setWidth(pageWidth());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <section className="section resume-section">
      <h1 className="section-title"><span>cv/</span>{cv.title}</h1>
      <div className="resume-actions">
        <a className="btn btn-primary" {...main}>
          {cv.download}
        </a>
        <a className="btn btn-outline" {...other}>
          {cv.other}
        </a>
      </div>

      <div className="resume">
        <Document file={main.href} onLoadSuccess={onDocumentLoadSuccess} loading={<p className="resume-loading">{loadingCv}</p>}>
          {Array.from(
            new Array(numPages),
            (el, index) => (
              <Page key={`page_${index + 1}`} pageNumber={index + 1} width={width} />
            ),
          )}
        </Document>
      </div>
    </section>
  );
}

export default Resume;
