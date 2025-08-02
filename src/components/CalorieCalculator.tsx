import { useState } from 'react';

type Gender = 'male' | 'female';
type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active';

const CalorieCalculator = () => {
  const [age, setAge] = useState(24);
  const [gender, setGender] = useState<Gender>('male');
  const [weight, setWeight] = useState(70); // in kg
  const [height, setHeight] = useState(173); // in cm
  const [activity, setActivity] = useState<ActivityLevel>('light');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    let bmr = 0;

    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const activityFactor: Record<ActivityLevel, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };

    const calories = bmr * activityFactor[activity];
    setResult(Math.round(calories));
  };

  return (
    <div className="max-w-lg mx-auto p-20 mt-10 rounded-xl shadow-2xl bg-white/30 backdrop-blur-md border border-white/20">
      <h1 className="text-2xl font-medium mb-4 text-center">Calorie Intake Calculator</h1>

      <div className="space-y-4">
        <div>
          <label className="block font-medium">Age</label>
          <input value={age} onChange={(e) => setAge(+e.target.value)}
            className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block font-medium">Gender</label>
          <select value={gender} onChange={(e) => setGender(e.target.value as Gender)}
            className="w-full p-2 border rounded">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Weight (kg)</label>
          <input value={weight} onChange={(e) => setWeight(+e.target.value)}
            className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block font-medium">Height (cm)</label>
          <input value={height} onChange={(e) => setHeight(+e.target.value)}
            className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block font-medium">Activity Level</label>
          <select value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            className="w-full p-2 border rounded">
            <option value="sedentary">Sedentary (little or no exercise)</option>
            <option value="light">Light exercise (1–3 days/week)</option>
            <option value="moderate">Moderate exercise (3–5 days/week)</option>
            <option value="active">Active (6–7 days/week)</option>
            <option value="very_active">Very active (twice/day)</option>
          </select>
        </div>

        <button onClick={calculate}
          className="w-full bg-gray-700 text-white font-semibold py-2 px-4 rounded hover:bg-gray-800">
          Calculate
        </button>

        {result !== null && (
          <div className="mt-4 text-center">
            <p className="text-lg font-medium">Your daily calorie needs: </p>
            <p className="text-2xl font-bold">{result} kcal</p>
            <div className='flex justify-around space-x-20'>
            <p className="text-lg font-medium">Bulk: </p>
            <p className="text-lg font-medium">Cut: </p>
            </div>
            <div className='flex justify-around space-x-20'>
            <p className="text-2xl font-bold">{result + 500} kcal</p>
            <p className="text-2xl font-bold">{result - 500} kcal</p>
            </div>
          </div>
        )}

        
      </div>
    </div>
  );
};

export default CalorieCalculator;
