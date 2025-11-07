import loadingStyles from './loading.module.css'

export default function MealsLoadingPage() {
  return <p className={`${loadingStyles.dots} ${loadingStyles.loading}`}>Fetching Meals</p>
} 