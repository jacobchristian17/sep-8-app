import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext"
import LeagueService from "../services/LeagueService";

export default function Schedule() {
    const accessToken = useAuthContext();
    const [league, setLeague] = useState(null);
    const [matches, setMatches] = useState([]);
    const [leaderboard, setLeaderboard] = useState({});

    useEffect(() => {
        if (accessToken) {
            loadData();
        }

    }, [accessToken])

    // useEffect(() => {

    // }, [league])


    async function loadData() {
        if (league) return;
        const newLeague = new LeagueService();
        setLeague(newLeague);
        await newLeague.fetchData(accessToken);
        setMatches(newLeague.getMatches());
        setLeaderboard({ ...newLeague.getLeaderboard() });

    }

    async function getLeaderboards() {
        // league.getMatches();
    }

    return (
        <div className="">
            <button onClick={getLeaderboards}>hello</button>
            <table>
                <thead>
                    <tr>
                        <th>Date/Time</th>
                        <th>Stadium</th>
                        <th>Home Team</th>
                        <th>Away Team</th>
                    </tr>
                </thead>
                <tbody>
                    {matches?.map((match, i) => (
                        <tr key={"match_" + i}>
                            <td>{new Date(match.matchDate).toDateString()}</td>
                            <td>{match.stadium}</td>
                            <td>{match.homeTeam} {match.homeTeamScore}  : </td>
                            <td>{match.awayTeamScore} {match.awayTeam} </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <table>
                <thead>
                    <tr>
                        <th>Team Name</th>
                        <th>MP</th>
                        <th>GF</th>
                        <th>GA</th>
                        <th>Points</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.keys(leaderboard).length > 0 && Object.keys(leaderboard).map(
                        (team, i) => (
                            <tr key={"team_"+i}>
                                <td>{team}</td>
                                <td>{leaderboard[team]["matchPlayed"]}</td>
                                <td>{leaderboard[team]["goalsFor"]}</td>
                                <td>{leaderboard[team]["goalsAgainst"]}</td>
                                <td>{leaderboard[team]["points"]}</td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    )
}