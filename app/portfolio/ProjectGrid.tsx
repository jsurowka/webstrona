"use client";
import { useState } from 'react';
import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';
import { projects } from './projects';
const filters = ['Wszystkie', 'Strony internetowe', 'Aplikacje webowe', 'Projekty koncepcyjne'] as const;
export default function ProjectGrid() {
  const [filter,setFilter] = useState<(typeof filters)[number]>('Wszystkie');
  const shown = projects.filter(project => filter === 'Wszystkie' || project.category === filter);
  return <><div className="work-filters" aria-label="Filtruj projekty">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><p className="work-count" role="status">{shown.length} {shown.length === 1 ? 'projekt' : shown.length < 5 ? 'projekty' : 'projektów'}</p><div className="work-grid">{shown.map(project => <article id={project.id} key={project.id} className="work-card"><a className="work-image" href={project.url} aria-label={`Zobacz projekt ${project.title}`}><Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 32vw"/></a><div className="work-card-body"><p className="work-category">{project.category}</p><h2>{project.title}</h2><p>{project.description}</p><div className="work-service-links" aria-label="Powiązane usługi">{project.services.map(service => <a href={service.href} key={service.href}>{service.name} <IconArrowUpRight size={14} aria-hidden="true"/></a>)}</div><a className="work-link" href={project.url}>Zobacz projekt <IconArrowUpRight size={18} aria-hidden="true"/></a></div></article>)}</div></>;
}
