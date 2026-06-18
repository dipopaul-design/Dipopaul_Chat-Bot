import { User } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-[222px] bg-white border-r border-gray-200 p-6">
      <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center">
        <User className="w-7 h-7 text-white" />
      </div>
    </div>
  );
}

// Made with Bob
