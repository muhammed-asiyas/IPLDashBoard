import './index.css'

const LatestMatch = props => {
  const {latestMatch} = props
  const {
    umpires,
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
  } = latestMatch
  return (
    <div className="latest-match-container">
      <h1 className="latestmatch-heading">Latest Matches</h1>
      <div className="latest-match-box">
        <div className="match-sm-venue">
          <div>
            <p className="competing-team">{competingTeam}</p>
            <p className="date">{date}</p>
            <p className="venue">{venue}</p>
            <p className="result">{result}</p>
          </div>
          <div>
            <img
              className="competing-team-logo"
              src={competingTeamLogo}
              alt={`latest match ${competingTeam}`}
            />
          </div>
        </div>
        <div>
          <li className="details-container">
            <p className="heading-details">First Innings</p>
            <p className="details-item">{firstInnings}</p>
          </li>
          <li className="details-container">
            <p className="heading-details">Second Innings</p>
            <p className="details-item">{secondInnings}</p>
          </li>
          <li className="details-container">
            <p className="heading-details">Man Of The Match</p>
            <p className="details-item">{manOfTheMatch}</p>
          </li>
          <li className="details-container">
            <p className="heading-details">Umpires</p>
            <p className="details-item">{umpires}</p>
          </li>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
