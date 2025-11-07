import ImagePicker from '@/components/meals/image-picker'
import shareMeal from '@/lib/actions'
import classes from './page.module.css'

export default function MealsSharePage() {
  return <>
    <header className={classes.header}>
      <h1>Share you <span className={classes.highlight} >favorite meal</span></h1>
      <p>Or any other meal you feel needs sharing! </p>
    </header>
    <main className={classes.main}>
      <form className={classes.form} action={shareMeal}>
        <div className={classes.row}>
          <p>
            <label htmlFor='name' >Your name</label>
            <input type='text' id='name' name='name' required></input>
          </p>

          <p>
            <label htmlFor='email'>Your email</label>
            <input type='text' id='email' name='email' required></input>
          </p>
        </div>
        <p>
          <label htmlFor='title'>Your title</label>
          <input type='text' id='title' name='title' required></input>
        </p>
        <p>
          <label htmlFor='summary'>Short summary</label>
          <input type='text' id='summary' name='summary' required></input>
        </p>
        <p>
          <label htmlFor='instructions'>Short instructions</label>
          <textarea
            id='instructions'
            name='instructions'
            row='10'
            required></textarea>
        </p>
        <ImagePicker label='your image' name='image' />
        <p className={classes.actions}>
          <button type='submit'>Share meal</button>
        </p>
      </form>
    </main>
  </>
}