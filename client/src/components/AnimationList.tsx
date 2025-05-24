import { useEffect, useState } from 'react';
import axios from 'axios';
import { Animation } from '../types/Animation';
import AnimationPreview from './AnimationPreview';

interface AnimationListProps {
  onSelectAnimation: (animation: Animation) => void;
}

const AnimationList: React.FC<AnimationListProps> = ({ onSelectAnimation }) => {
  const [animations, setAnimations] = useState<Animation[]>([]);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    characterType: '',
    tags: '',
  });

  const fetchAnimations = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.characterType) params.append('characterType', filters.characterType);
      if (filters.tags) params.append('tags', filters.tags);
      const response = await axios.get(`http://localhost:5000/api/animations?${params}`);
      setAnimations(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch animations');
    }
  };

  useEffect(() => {
    fetchAnimations();
  }, [filters]);

  const downloadAnimation = (animation: Animation) => {
    const link = document.createElement('a');
    link.href = `http://localhost:5000${animation.filePath}`;
    link.download = `${animation.name}.fbx`;
    link.click();
  };

  return (
    <div className="w-full max-w-6xl">
      <h2 className="text-2xl font-bold mb-4">Animation Library</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-4 flex gap-4">
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="p-2 border rounded"
        >
          <option value="">All Categories</option>
          <option value="expression">Expression</option>
          <option value="movement">Movement</option>
          <option value="action">Action</option>
        </select>
        <select
          value={filters.characterType}
          onChange={(e) => setFilters({ ...filters, characterType: e.target.value })}
          className="p-2 border rounded"
        >
          <option value="">All Types</option>
          <option value="human">Human</option>
          <option value="animal">Animal</option>
          <option value="bird">Bird</option>
          <option value="vehicle">Vehicle</option>
          <option value="abstract">Abstract</option>
        </select>
        <input
          type="text"
          placeholder="Tags (comma-separated)"
          value={filters.tags}
          onChange={(e) => setFilters({ ...filters, tags: e.target.value })}
          className="p-2 border rounded"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {animations.map((animation) => (
          <div key={animation._id} className="bg-white p-4 rounded shadow">
            <AnimationPreview filePath={animation.filePath} />
            <h3 className="text-lg font-semibold">{animation.name}</h3>
            <p>Category: {animation.category}</p>
            <p>Type: {animation.characterType}</p>
            <p>Tags: {animation.tags.join(', ')}</p>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => onSelectAnimation(animation)}
                className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
              >
                Select
              </button>
              <button
                onClick={() => downloadAnimation(animation)}
                className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              >
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimationList;