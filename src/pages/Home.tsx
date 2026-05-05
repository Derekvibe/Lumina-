import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import db from '../data/db.json';
import { UserCard } from '../components/users/UserCard';
import { LocationFilter } from '../components/users/LocationFilter';
import type { User } from '../types';

export const Home = () => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const users: User[] = db.users;

  const locations = useMemo(() => {
    const locs = new Set(users.map((u) => u.location));
    return Array.from(locs).sort();
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesLocation = selectedLocation ? u.location === selectedLocation : true;
      const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesLocation && matchesSearch;
    });
  }, [selectedLocation, searchQuery, users]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="mb-12 max-w-2xl text-center sm:text-left">
        <h1 className="text-4xl font-light text-slate-900 sm:text-5xl tracking-tight mb-4">
          Featured Photographers
        </h1>
        <p className="text-lg text-slate-500 font-light leading-relaxed">
          Discover visual artists and explore their professional portfolios.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <LocationFilter
          locations={locations}
          selectedLocation={selectedLocation}
          onSelect={setSelectedLocation}
        />
        
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search photographers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-full text-sm placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all bg-white"
          />
        </div>
      </div>

      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white shadow-sm rounded-2xl border border-slate-100">
          <p className="text-slate-500 text-lg font-light">No photographers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
