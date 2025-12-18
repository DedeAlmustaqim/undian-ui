import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { DrawingPage } from './components/DrawingPage';
import { ControlPage } from './components/ControlPage';
import { prizeCategories } from './data/mockData';
import { PrizeCategory, Participant } from './types/prize';

export default function App() {
  const [categories, setCategories] = useState<PrizeCategory[]>(prizeCategories);
  const [currentCategoryId, setCurrentCategoryId] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [view, setView] = useState<'home' | 'drawing' | 'control'>('home');

  const currentCategory = categories.find(c => c.id === currentCategoryId);

  const handleSelectCategory = (categoryId: string) => {
    setCurrentCategoryId(categoryId);
    setView('drawing');
  };

  const handleSelectCategoryFromControl = (categoryId: string) => {
    setCurrentCategoryId(categoryId);
  };

  const handleStartDrawing = () => {
    if (currentCategoryId) {
      setIsDrawing(true);
    }
  };

  const handleStopDrawing = () => {
    setIsDrawing(false);
  };

  const handleDrawingComplete = (winners: Participant[]) => {
    // Update the category with winners
    setCategories(prev => prev.map(cat => 
      cat.id === currentCategoryId
        ? { ...cat, winners }
        : cat
    ));
    setIsDrawing(false);
  };

  const handleBackToHome = () => {
    setView('home');
    setIsDrawing(false);
  };

  const handleOpenControl = () => {
    setView('control');
  };

  const handleBackToHomeFromControl = () => {
    setView('home');
  };

  return (
    <div className="min-h-screen">
      {view === 'home' && (
        <HomePage
          categories={categories}
          onSelectCategory={handleSelectCategory}
          onOpenControl={handleOpenControl}
        />
      )}

      {view === 'drawing' && currentCategory && (
        <DrawingPage
          category={currentCategory}
          isDrawing={isDrawing}
          onBack={handleBackToHome}
          onDrawingComplete={handleDrawingComplete}
        />
      )}

      {view === 'control' && (
        <ControlPage
          categories={categories}
          isDrawing={isDrawing}
          currentCategory={currentCategoryId}
          onStart={handleStartDrawing}
          onStop={handleStopDrawing}
          onBack={handleBackToHomeFromControl}
          onSelectCategory={handleSelectCategoryFromControl}
        />
      )}
    </div>
  );
}