"use client";

import { FileSearch } from "lucide-react";
import Link from "next/link";

export default function TemplateNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100svh-4rem)] px-6 text-center">
      {/* Icon */}
      <div className="p-6 rounded-lg bg-gray-100 dark:bg-gray-800">
        <FileSearch className="h-12 w-12 text-red-500 dark:text-red-400" />
      </div>

      {/* Title */}
      <h2 className="mt-6 text-2xl font-normal text-gray-800 dark:text-gray-100">
        Template Not Found
      </h2>

      {/* Subtitle */}
      <p className="mt-3 text-base text-gray-600 dark:text-gray-400 max-w-md">
        The template you’re looking for doesn’t exist or may have been removed.
      </p>

      {/* Actions */}
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link href="/dashboard/templates" passHref>
          <a className="px-5 py-2.5 rounded-lg bg-mineral text-canvas font-medium hover:bg-mineral/90 transition-colors">
            Browse Templates
          </a>
        </Link>
        <Link href="/dashboard" passHref>
          <a
            className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 
                       text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-100 
                       dark:hover:bg-gray-800 transition-colors">
            Back to Dashboard
          </a>
        </Link>
      </div>
    </div>
  );
}
