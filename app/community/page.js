import Image from 'next/image';

import communityClasses from '@/app/community/page.module.css';

import mealIcon from '@/assets/icons/meal.png';
import communityIcon from '@/assets/icons/community.png';
import eventsIcon from '@/assets/icons/events.png';


export default function CommunityPage() {
  return (<>
    <header className={communityClasses.header}>
      <h1> One shared passion: <span className={communityClasses.highlight}>Food</span></h1>
      <p>Join our community & Share your Favourite Recipes!</p>
    </header>
    <main className={communityClasses.main}>
      <h2>Community Perks</h2>

      <ul className={communityClasses.perks}>
        <li> <Image src={mealIcon} alt="A delicious Meal" />
          <p> Share & discover recipes</p>
        </li>

        <li>
          <Image src={communityIcon} alt="A crowd of people & cooking" />
          <p>Find new friends & Like-minded people</p>
        </li>

        <li>
          <Image src={eventsIcon} alt="A crowd of people at cooking event" />
          <p> Participate in exclusive events</p>
        </li>
      </ul>
    </main>
  </>)
}