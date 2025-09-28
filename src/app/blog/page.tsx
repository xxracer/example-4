export default function BlogPage() {
    return (
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Blog
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            News, articles, and insights from the team.
          </p>
        </div>
        <div className="mt-16 text-center">
            <p className="text-muted-foreground">Blog posts coming soon...</p>
        </div>
      </div>
    );
  }