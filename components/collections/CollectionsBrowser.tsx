'use client';

import React, { useState } from 'react';
import { Building2, Gem, Shirt, SwatchBook } from 'lucide-react';
import { Section } from '@/components/layout/section';
import { CollectionCard } from '@/components/ui/collection-card';
import { COLLECTIONS_DATA, CollectionCategory } from '@/lib/data/collections';

type CollectionGroup = CollectionCategory['group'];
type Filter = 'all' | CollectionGroup;

const GROUPS: Array<{ id: CollectionGroup; title: string; description: string; icon: React.ElementType }> = [
  { id: 'Bespoke Tailoring', title: 'Bespoke Tailoring', description: 'The modern wardrobe, made around your fit—from suits and blazers to formal shirts and trousers.', icon: Shirt },
  { id: 'Wedding Collections', title: 'Wedding Collections', description: 'Sherwanis, kurtas, Modi coats, and Indo-Western wear for weddings, receptions, and festivals.', icon: Gem },
  { id: 'Fabrics & Casualwear', title: 'Fabrics & Casualwear', description: 'Mill fabrics, relaxed piqué polos, and performance apparel for everyday wear.', icon: SwatchBook },
  { id: 'Corporate', title: 'Corporate Uniforms', description: 'Professional workplace apparel, branded uniform programs, and bulk supply.', icon: Building2 },
];

export function CollectionsBrowser() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const visibleGroups = activeFilter === 'all' ? GROUPS : GROUPS.filter((group) => group.id === activeFilter);

  return (
    <Section variant="default" className="py-12 sm:py-16">
    <div role="group" aria-label="Filter collections" className="flex flex-wrap gap-2 border-b border-border pb-6">
      <button type="button" aria-pressed={activeFilter === 'all'} onClick={() => setActiveFilter('all')} className={`min-h-11 rounded-full px-4 py-2 text-xs font-medium transition-colors ${activeFilter === 'all' ? 'bg-forest text-ivory' : 'bg-surface-muted text-muted hover:text-foreground'}`}>All collections ({COLLECTIONS_DATA.length})</button>
      {GROUPS.map((group) => {
        const count = COLLECTIONS_DATA.filter((collection) => collection.group === group.id).length;
        return <button type="button" key={group.id} aria-pressed={activeFilter === group.id} onClick={() => setActiveFilter(group.id)} className={`min-h-11 rounded-full px-4 py-2 text-xs font-medium transition-colors ${activeFilter === group.id ? 'bg-forest text-ivory' : 'bg-surface-muted text-muted hover:text-foreground'}`}>{group.title} ({count})</button>;
      })}
    </div>

    <div className="mt-10 space-y-16 sm:space-y-20">
      {visibleGroups.map((group) => {
        const collections = COLLECTIONS_DATA.filter((collection) => collection.group === group.id);
        const Icon = group.icon;
        return (
          <section key={group.id} aria-labelledby={`group-${group.id.replace(/[^a-z]/gi, '-').toLowerCase()}`}>
            <div className="mb-7 flex flex-col gap-3 border-l-2 border-accent pl-5 sm:flex-row sm:items-end sm:justify-between">
              <div><span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"><Icon className="h-3.5 w-3.5" /> Curated category</span><h2 id={`group-${group.id.replace(/[^a-z]/gi, '-').toLowerCase()}`} className="mt-2 font-serif text-3xl sm:text-4xl">{group.title}</h2></div>
              <p className="max-w-xl text-sm leading-relaxed text-muted">{group.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {collections.map((collection) => <CollectionCard key={collection.slug} slug={collection.slug} title={collection.title} subtitle={collection.subtitle} season={collection.season} itemCount={collection.itemsCount} imageUrl={collection.imageUrl} group={collection.group} />)}
            </div>
          </section>
        );
      })}
    </div>
  </Section>
  );
}
