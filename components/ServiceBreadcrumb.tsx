import { IconChevronRight } from '@tabler/icons-react';

const site = 'https://web-boost.pl';

export default function ServiceBreadcrumb({ name, path, description, category = { name: 'Strony WWW', path: '/strony-www' } }: { name: string; path: string; description: string; category?: { name: string; path: string } }) {
  const items = [
    { name: 'Strona główna', path: '/' },
    category,
    { name, path },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${site}${item.path}` })) },
      { '@type': 'Service', name, description, url: `${site}${path}`, provider: { '@type': 'Organization', name: 'Web-Boost', url: `${site}/` }, areaServed: { '@type': 'Country', name: 'Polska' } },
    ],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <nav className="firm-wrap service-breadcrumb" aria-label="Ścieżka nawigacyjna">
      <ol>{items.map((item, index) => <li key={item.path}>
        {index > 0 && <IconChevronRight size={15} stroke={1.7} aria-hidden="true"/>}
        <a href={item.path} aria-current={index === items.length - 1 ? 'page' : undefined}>{item.name}</a>
      </li>)}</ol>
    </nav>
  </>;
}
