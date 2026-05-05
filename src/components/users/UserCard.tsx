import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import type { User } from '../../types';

interface UserCardProps {
  user: User;
}

export const UserCard = ({ user }: UserCardProps) => {
  return (
    <Link to={`/profile/${user.id}`} className="group block">
      <div className="flex flex-col items-center text-center space-y-4 py-4">
        <div className="relative overflow-hidden rounded-full w-32 h-32 mb-2">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-full"></div>
        </div>
        <div>
          <h3 className="text-xl font-medium text-slate-900 group-hover:text-slate-600 transition-colors">{user.name}</h3>
          <div className="flex items-center justify-center mt-1.5 text-sm text-slate-500 font-light">
            <MapPin className="h-3.5 w-3.5 mr-1" />
            {user.location}
          </div>
        </div>
      </div>
    </Link>
  );
};
