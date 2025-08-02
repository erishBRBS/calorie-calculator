import CalorieCalculator from './components/CalorieCalculator';

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url('/background.jpg')`,
      }}
    >
      <CalorieCalculator />
    </div>
  );
}

export default App;
