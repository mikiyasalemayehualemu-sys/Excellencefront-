import { Helmet } from 'react-helmet-async';
import { useTranslation } from '../context/LanguageContext';

const SEO = () => {
    const t = useTranslation();

    // Default image if none provided
    const defaultImage = "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop";
    const siteUrl = "https://excellencecafe.com"; // Replace with actual URL when deployed

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{t.seo.title}</title>
            <meta name="title" content={t.seo.title} />
            <meta name="description" content={t.seo.description} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={siteUrl} />
            <meta property="og:title" content={t.seo.title} />
            <meta property="og:description" content={t.seo.description} />
            <meta property="og:image" content={defaultImage} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={siteUrl} />
            <meta property="twitter:title" content={t.seo.title} />
            <meta property="twitter:description" content={t.seo.description} />
            <meta property="twitter:image" content={defaultImage} />
        </Helmet>
    );
};

export default SEO;
