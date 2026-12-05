"use client";

import Image from "next/image";
import Link from "next/link";

interface TemplateCardProps {
  slug: string;
  icon: string;
  name: string;
  desc: string;
}

export default function DashboardTemplateCard({
  slug,
  icon,
  name,
  desc,
}: TemplateCardProps) {
  return (
    <Link href={`/dashboard/template/${slug}`} className="block h-full">
      <div
        className="group surface-gradient flex h-full cursor-pointer flex-col justify-between p-6
                   transition-[transform,border-color,background-color] duration-300 ease-batik
                   hover:-translate-y-0.5 hover:border-mineral/25 hover:bg-mineral/[0.03]">
        {/* Icon + Title */}
        <div className="mb-4 flex flex-col gap-4">
          <div className="w-fit rounded-md bg-chip p-2.5">
            <Image
              src={icon}
              alt=""
              width={32}
              height={32}
              className="object-contain opacity-90"
            />
          </div>
          <h2 className="type-feature text-mineral">{name}</h2>
        </div>

        {/* Description */}
        <p className="type-small line-clamp-3 text-subtle">{desc}</p>
      </div>
    </Link>
  );
}
