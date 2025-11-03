import { useLanguage } from '@/contexts/LanguageContext';

export function ExperienceSection() {
      const { translations } = useLanguage();

      return (
            <section id="experience" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-muted">
                  <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="space-y-8 sm:space-y-10 md:space-y-12">
                              <div className="text-center">
                                    <h2 className="font-inter-tight text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
                                          {translations.experience.title}
                                    </h2>
                              </div>

                              <div className="prose prose-lg max-w-none space-y-6">
                                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                                          {translations.experience.introduction}
                                    </p>

                                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                                          {translations.experience.highway.description}
                                    </p>

                                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                                          {translations.experience.zippys.description}
                                    </p>

                                    <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                                          {translations.experience.tennessee.description}
                                    </p>
                              </div>
                        </div>
                  </div>
            </section>
      );
}
