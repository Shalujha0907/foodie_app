import mealsGridStyles from '@/components/meals/meals-grid.module.css';
import MealItem from '@/components/meals/meals-item';

export default function MealsGrid({ meals }) {
  return <ul className={mealsGridStyles.meals}>
    {meals.map((meal) => (
      <li key={meal.id}>
        <MealItem {...meal} />
      </li>
    ))}
  </ul>
}