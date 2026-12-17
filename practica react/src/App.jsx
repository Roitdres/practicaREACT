import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App () {
  const formatUserName = (userName) => `@${userName}`

  return (
    <section className="App">
      <TwitterFollowCard isFollowing userName="midudev" name="Miguel Ángel Durán" />
      <TwitterFollowCard isFollowing={false} userName="pheralb" name="Pablo Hernandez" />
      <TwitterFollowCard isFollowing userName="elonmusk" name="Elon Musk" />
      <TwitterFollowCard isFollowing userName="vxnder" name="Vanderhart" />
    </section>
  )
}