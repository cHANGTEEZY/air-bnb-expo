import { useState } from 'react';

import { EmptyStays } from './components/empty-stays';
import { ExploreFilters } from './components/explore-filters';
import { ExploreToolbar } from './components/explore-toolbar';
import { StayGrid } from './components/stay-grid';
import { sorts, type CategoryLabel, type SortOption } from './explore-options';
import { stays } from './stays';

export default function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryLabel>('All stays');
  const [sort, setSort] = useState<SortOption>(sorts[0]);
  const term = query.trim().toLowerCase();
  const results = stays.filter(
    stay =>
      (category === 'All stays' || stay.category === category) &&
      [stay.city, stay.country, stay.name, stay.category]
        .join(' ')
        .toLowerCase()
        .includes(term),
  );
  if (sort === 'Lowest price') results.sort((a, b) => a.price - b.price);
  if (sort === 'Highest rating')
    results.sort((a, b) => Number(b.rating) - Number(a.rating));

  return (
    <>
      <StayGrid
        data={results}
        header={
          <ExploreFilters
            query={query}
            category={category}
            sort={sort}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />
        }
        empty={
          <EmptyStays
            title="No stays found"
            message="Try another destination or choose a different category."
          />
        }
      />
      <ExploreToolbar
        sort={sort}
        onQueryChange={setQuery}
        onSortChange={setSort}
      />
    </>
  );
}
