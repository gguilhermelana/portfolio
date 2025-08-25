import { cn } from "@/lib/utils";

interface ProjectCardProps {
  image: string;
  title: string;
  date: string;
  description: string;
  categories: string[];
  className?: string;
  featured?: boolean;
}

export function ProjectCard({
  image,
  title,
  date,
  description,
  categories,
  className,
  featured = false
}: ProjectCardProps) {
  if (featured) {
    return (
      <div className={cn(
        "group cursor-pointer transition-all duration-300 mb-32",
        className
      )}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Project Info */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-inter-tight text-display font-bold text-foreground mb-2">
                {title}
              </h2>
              <p className="text-body text-muted-foreground">
                {date}
              </p>
            </div>
          </div>
          
          {/* Project Description */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-body text-foreground leading-relaxed">
              {description}
            </p>
          </div>
          
          {/* Categories */}
          <div className="lg:col-span-3 lg:text-right">
            <div className="flex flex-wrap lg:justify-end gap-2">
              {categories.map((category, index) => (
                <span
                  key={index}
                  className="px-4 py-2 text-small border border-border rounded-full text-foreground hover:bg-subtle transition-colors duration-200"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Project Image */}
        <div className="mt-12">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={image}
              alt={title}
              className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "group cursor-pointer transition-all duration-300",
      "hover:transform hover:translate-y-[-4px]",
      className
    )}>
      {/* Image */}
      <div className="relative overflow-hidden rounded-lg mb-6">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        {/* Title and Date */}
        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-foreground">
            {title}
          </h3>
          <p className="text-small text-muted-foreground">
            {date}
          </p>
        </div>
        
        {/* Description */}
        <p className="text-body text-subtle-foreground leading-relaxed">
          {description}
        </p>
        
        {/* Categories */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((category, index) => (
            <span
              key={index}
              className="px-3 py-1 text-caption bg-subtle text-subtle-foreground rounded-full border border-border"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}