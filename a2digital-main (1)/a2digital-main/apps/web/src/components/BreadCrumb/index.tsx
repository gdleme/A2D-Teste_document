import Link from 'next/link';
import './index.css';

export function BreadCrumb({
  pages
}: {
  readonly pages: {
    name: string;
    link: string;
  }[];
}) {
  return (
    <div style={{ marginTop: pages.length > 1 ? 0 : '1rem' }}>
      <ul className="breadcrumb">
        {pages.map(({ name, link }) => (
          <li key={name}>
            <Link href={link}>{name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
