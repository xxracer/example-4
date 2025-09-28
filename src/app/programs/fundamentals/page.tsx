import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Beginner Jiu Jitsu Fundamentals: Safe Start and Gi/No-Gi Introduction in Katy',
};


export default function FundamentalsProgramPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": []
    };
    return (
        <>
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="container mx-auto px-4 py-16 sm:py-24">
            <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Beginner Jiu Jitsu Fundamentals Program: Start Your Journey Safely in Katy, TX
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Our Fundamentals Program is the perfect entry point for new students. We focus on the core movements, body positioning, and essential self-defense techniques that form the bedrock of the art. This dedicated class environment ensures you learn safely and effectively, gaining the confidence needed to transition smoothly into the main Adult Program. You will be introduced to both Gi (uniform) and No-Gi training styles.
            </p>
            </div>
        </div>
        </>
    );
}
