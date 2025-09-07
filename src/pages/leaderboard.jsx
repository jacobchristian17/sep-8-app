import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext"
import LeagueService from "../services/LeagueService";

export default function Leaderboard() {
    const accessToken = useAuthContext();
    const [league, setLeague] = useState(null);
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        if (accessToken) {
            loadData();
        }

    }, [accessToken])


    async function loadData() {
        if (league) return;
        const newLeague = new LeagueService();
        setLeague(newLeague);
        await newLeague.fetchData(accessToken);
        setLeaderboard([ ...newLeague.getLeaderboard() ]);

    }

    return (
        <div className="">
            <table>
                <thead>
                    <tr>
                        <th>Team Name</th>
                        <th>MP</th>
                        <th>GF</th>
                        <th>GA</th>
                        <th>GD</th>
                        <th>Points</th>
                    </tr>
                </thead>
                <tbody>
                    {leaderboard.length > 0 && leaderboard.map(
                        (team, i) => (
                            <tr key={"team_" + i}>
                                <td>{team.teamName}</td>
                                <td>{team.matchesPlayed}</td>
                                <td>{team.goalsFor}</td>
                                <td>{team.goalsAgainst}</td>
                                <td>{team.goalsFor - team.goalsAgainst}</td>
                                <td>{team.points}</td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    )
}