import React from 'react';
import Link from 'next/link';
import { BreadcrumbItem } from '@/lib/types';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav 
      className={`flex items-center space-x-1 text-sm text-slate-700 ${className}`}
      aria-label="Breadcrumb navigation"
    >
      <ol className="flex items-center space-x-1" itemScope itemType="https://schema.org/BreadcrumbList">
        {items.map((item, index) => (
          <li 
            key={item.href} 
            className="flex items-center"
            itemProp="itemListElement" 
            itemScope 
            itemType="https://schema.org/ListItem"
          >
            {index < items.length - 1 ? (
              <>
                <Link
                  href={item.href}
                  className="hover:text-primary-600 transition-colors duration-200 font-medium"
                  itemProp="item"
                >
                  <span itemProp="name">{item.name}</span>
                </Link>
                <meta itemProp="position" content={String(index + 1)} />
                <svg
                  className="w-4 h-4 mx-2 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </>
            ) : (
              <span 
                className="text-black font-semibold cursor-default"
                itemProp="name"
                aria-current="page"
              >
                {item.name}
                <meta itemProp="position" content={String(index + 1)} />
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;