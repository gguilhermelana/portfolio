const categories = [
  "UI/UX",
  "BRANDING", 
  "MOBILE APP",
  "WEBSITE DESIGN"
];

export function HeroSection() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main heading */}
          <div className="lg:col-span-8">
            <h1 className="font-inter-tight text-hero font-bold text-foreground tracking-tight leading-none">
              Bringing your brand to life in the{" "}
              <span className="text-muted-foreground">digital world</span>
            </h1>
          </div>
          
          {/* Categories sidebar */}
          <div className="lg:col-span-4 lg:pt-12">
            <div className="space-y-6">
              {categories.map((category, index) => (
                <div key={index} className="text-right">
                  <span className="text-small font-medium text-muted-foreground tracking-wider">
                    {category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}