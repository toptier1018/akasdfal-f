"use client";

import { Star, Users } from "lucide-react";
import Link from "next/link";
import { Course } from "@/types/course";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  return (
    <Link href={`/course/${course.id}`}>
      <div className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg hover:border-primary/50 transition-all duration-300">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-muted h-40 group-hover:scale-105 transition-transform duration-300">
          <img
            src={course.image || "/placeholder.svg"}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-bold">
              {discount}%
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-foreground text-sm leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          {/* Instructor */}
          <p className="text-xs text-muted-foreground mb-3">
            {course.instructor}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center gap-0.5">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              <span className="text-xs font-medium text-foreground">
                {course.rating}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({course.reviews.toLocaleString()})
            </span>
          </div>

          {/* Students */}
          <div className="flex items-center gap-1 mb-4 text-xs text-muted-foreground">
            <Users className="w-3.5 h-3.5" />
            <span>{course.students.toLocaleString()}명</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              ₩{course.price.toLocaleString()}
            </span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-muted-foreground line-through">
                ₩{course.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
