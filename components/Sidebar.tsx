'use client'
import { sidebarLinks } from '@/constants'
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link'
import { usePathname } from 'next/navigation';

import React from 'react'

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <>
    <section className='sticky top-0 left-0 bg-accent p-6 pt-28 
     max-sm:hidden'>
      <div className='flex flex-1 flex-col gap-6'>
        {sidebarLinks.map((link) =>{
          const isActive = pathname === link.route || pathname.startsWith(link.route);
          
          return(
            <Link
              href={link.route}
              key={link.label}
              className={cn('flex gap-4 items-center p-4 rounded-lg',
                  {'bg-amber-400': isActive}
              )} //items-center is needed when you add icons to left of text
            >
              <Image 
              src={link.imgUrl}
              alt={link.label}
              height={24}
              width={24}
              />
              <p className='text-lg font-semibold max-lg:hidden'>
                {link.label}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
    </>
  )
}

export default Sidebar