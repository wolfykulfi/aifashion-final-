import React from 'react';
import ImageUploader from './components/ImageUploader';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-end gap-3">
          <h1 className="text-lg font-bold tracking-[0.2em] text-stone-900 uppercase">AI Fashion</h1>
          <span className="text-xs text-stone-400 tracking-widest pb-0.5">Color & Style Analysis</span>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <ImageUploader />
      </main>
    </div>
  );
}

export default App;
