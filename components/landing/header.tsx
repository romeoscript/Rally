import Link from 'next/link';
import Image from 'next/image';
import { LanguageSelector } from '../language-selector';

export function Header() { 

    return (
    <>
    <header className="p-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
                <Image
                src="/rt-logo.svg"
                alt="RallyPoint Logo"
                width={36}
                height={36}
                className="relative z-10"
                priority
                unoptimized
                style={{ width: '36px', height: '36px' }}
                />
                <div className="text-white font-bold text-2xl">RallyPoint</div>
            </Link>
        <LanguageSelector />
        </header>

    </>
)
}