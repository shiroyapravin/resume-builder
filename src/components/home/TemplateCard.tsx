"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TemplateCardProps {
  image: string;
  name: string;
  description: string;
  bestUseCase: string;
  templateId: string;
}

export default function TemplateCard({
  image,
  name,
  description,
  bestUseCase,
  templateId,
}: TemplateCardProps) {
  return (
    <div className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <Link
            href={`/build?template=${templateId}`}
            className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
          >
            Use Template
          </Link>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{name}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="mt-auto">
          <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-4">
            Best for: <span className="text-gray-700 dark:text-gray-300 lowercase">{bestUseCase}</span>
          </div>
          
          <Link
            href={`/build?template=${templateId}`}
            className="inline-flex items-center text-sm font-bold text-gray-900 dark:text-gray-100 group/link"
          >
            Use Template
            <ArrowRight className="ml-2 w-4 h-4 transform group-active:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
