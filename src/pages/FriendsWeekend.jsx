import FriendsActivities from '../components/friends-weekend/FriendsActivities.jsx'
import FriendsBeds from '../components/friends-weekend/FriendsBeds.jsx'
import FriendsBudget from '../components/friends-weekend/FriendsBudget.jsx'
import FriendsContact from '../components/friends-weekend/FriendsContact.jsx'
import FriendsIntro from '../components/friends-weekend/FriendsIntro.jsx'
import FriendsLiving from '../components/friends-weekend/FriendsLiving.jsx'
import FriendsRules from '../components/friends-weekend/FriendsRules.jsx'

function FriendsWeekend() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <FriendsIntro />
      <FriendsBeds />
      <FriendsBudget />
      <FriendsLiving />
      <FriendsActivities />
      <FriendsRules />
      <FriendsContact />
    </main>
  )
}

export default FriendsWeekend
