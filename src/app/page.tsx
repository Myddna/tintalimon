import { FaImage, FaInstagram } from 'react-icons/fa6';
import styles from './mainPage.module.css';
import { SiEventstore, SiKofi } from 'react-icons/si';
import Image from 'next/image';
import { BiSolidShoppingBag } from 'react-icons/bi';
import Link from 'next/link';

export default function Home() {
  const cardWidth = 'w-80 md:w-96';
  const commonCardStyle =
    `shadow-md rounded-lg md:absolute aspect-meishi ${cardWidth} ` +
    't-0 r-0 b-0 l-0 p-8 flex flex-col items-center justify-center ' +
    'bg-lemon-400';
  return (
    <div className={styles.main}>
      {/* Flipping group */}
      <div
        className={`${styles.card__content} relative ${cardWidth} aspect-meishi text-center transition-transform duration-1000`}
      >
        {/* Front */}
        <div className={`${styles.card__front} ${commonCardStyle}`}>
          <Image
            className={styles.card__logo}
            src={'/TintaLimon-Web.svg'}
            alt="Tinta Limón"
            width={200}
            height={125}
          />
          <h1>
            <span className="sr-only">Tinta Limón</span>
          </h1>
        </div>

        {/* back */}
        <div
          className={`${styles.card__back} ${commonCardStyle} text-black md:text-lg`}
        >
          <div className="mb-4 px-4 py-1 font-bold md:text-2xl">
            Relief printmaker
          </div>
          <ul className='mb-3'>
            <li>Mokuhanga (木版画)</li>
            <li>Linocut</li>
          </ul>
          <div className='text-sm'>Saragossa, Spain</div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 mt-3">
        <Link
          className="text-lg flex items-center gap-1 hover:underline hover:underline-offset-4 hover:text-cinnamon-400"
          href="https://instagram.com/tinta.limon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
          Instagram
        </Link>
        <Link
          className="text-lg flex items-center gap-1 hover:underline hover:underline-offset-4 hover:text-cinnamon-400"
          href="/gallery"
        >
          <FaImage />
          Print Gallery
        </Link>
      </div>
      {/* <div className="flex items-center gap-2 mt-1">
        <Link
          className="flex items-center gap-1 hover:underline hover:underline-offset-4 hover:text-cinnamon-400 text-sm"
          href="https://figbilbao.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BiSolidShoppingBag />
          Buy my prints at FIG Bilbao 2026 (26 - 29 November)
        </Link>
      </div> */}
    </div>
  );
}
