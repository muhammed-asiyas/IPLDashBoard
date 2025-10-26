import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails
  const getStatusClassName = status => (status === 'Won' ? 'won' : 'loss')
  const matchStatusClassName = `matchStatus ${getStatusClassName(matchStatus)}`
  return (
    <li className="matchDetails-container">
      <img
        className="competingTeamLogo"
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
      />
      <p className="competingTeam">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={matchStatusClassName}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
