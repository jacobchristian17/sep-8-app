import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext"
import LeagueService from "../services/LeagueService";
import { useAPIContext } from "../context/APIContext";

export default function Leaderboard() {
    const accessToken = useAuthContext();
    const { toggleLoading } = useAPIContext();
    const [league, setLeague] = useState(null);
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        if (accessToken) {
            loadData();
        }

    }, [accessToken])


    async function loadData() {
        if (league) return;
        toggleLoading();
        try {
            const newLeague = new LeagueService();
            setLeague(newLeague);
            await newLeague.fetchData(accessToken);
            setLeaderboard([...newLeague.getLeaderboard()]);
        } catch (error) {
            alert(error);
        }
        toggleLoading();

    }

    return (
        <div className="page-container">
            <h1>League Standings</h1>
            <table>
                <thead>
                    <tr>
                        <th>Team Name</th>
                        <th className="align-center">MP</th>
                        <th className="align-center hide-mobile">GF</th>
                        <th className="align-center hide-mobile">GA</th>
                        <th className="show-mobile align-center">GD</th>
                        <th className="align-center">Points</th>
                    </tr>
                </thead>
                <tbody>
                    {leaderboard.length > 0 && leaderboard.map(
                        (team, i) => (
                            <tr key={"team_" + i}>
                                <td className="bold team-container away align-left"><img className="country-flag" src={`https://flagsapi.codeaid.io/${team.teamName}.png`} alt={team.teamName + " Flag icon"} /> {team.teamName}</td>
                                <td className="align-center">{team.matchesPlayed}</td>
                                <td className="align-center hide-mobile">{team.goalsFor}</td>
                                <td className="align-center hide-mobile">{team.goalsAgainst}</td>
                                <td className="show-mobile align-center">{team.goalsFor - team.goalsAgainst}</td>
                                <td className="align-center bold points">{team.points}</td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    )
}