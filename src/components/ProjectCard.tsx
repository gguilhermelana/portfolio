import { cn } from "@/lib/utils";

interface ProjectCardProps {
  image: string;
  title: string;
  date: string;
  description: string;
  categories: string[];
  className?: string;
}

export function ProjectCard({
  image,
  title,
  date,
  description,
  categories,
  className
}: ProjectCardProps) {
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
          <h3 className="text-heading font-semibold text-foreground">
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