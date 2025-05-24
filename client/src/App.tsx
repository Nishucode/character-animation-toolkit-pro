import { useState } from 'react';
import AnimationList from './components/AnimationList';
import { Animation } from './types/Animation';
import './index.css';

function App() {
  const [selectedAnimation, setSelectedAnimation] = useState<Animation | null>(null);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <h1 className="text-4xl font-bold text-blue-800 mb-8">Character Animation Toolkit Pro</h1>
      <AnimationList onSelectAnimation={setSelectedAnimation} />
      {selectedAnimation && (
        <div className="mt-4 p-4 bg-white rounded shadow w-full max-w-6xl">
          <h2 className="text-xl font-bold">Selected: {selectedAnimation.name}</h2>
          <p>Category: {selectedAnimation.category}</p>
          <p>Type: {selectedAnimation.characterType}</p>
          <p>Tags: {selectedAnimation.tags.join(', ')}</p>
        </div>
      )}
    </div>
  );
}

export default App;