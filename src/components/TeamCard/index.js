import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamCard} = props
  const {id, name, teamImageUrl} = teamCard

  return (
    <ul className="eachteamCard-container">
      <Link to={`/team-matches/${id}`} className="item-link">
        <li className="list-items">
          <img className="team-logo" src={teamImageUrl} alt={name} />
          <p className="team-name">{name}</p>
        </li>
      </Link>
    </ul>
  )
}

export default TeamCard
