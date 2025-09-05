import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext"
import LeagueService from "../services/LeagueService";

export default function Schedule() {
    const accessToken = useAuthContext();
    const [matches, setMatches] = useState([]);

    useEffect(() => {
        if (accessToken)
            loadData();
    }, [accessToken])


    async function loadData() {
        if (matches.length > 0) return;
        const newLeague = new LeagueService();
        await newLeague.fetchData(accessToken);
        console.log(newLeague.getMatches(), Array.isArray(newLeague.getMatches()));
        setMatches(newLeague.getMatches());
    }



    const displayMatches = () => {
        console.log(matches);
    }
    return (
        <div className="">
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
                    {matches.map((match, i) => (
                        <tr key={"match_" + i}>
                            <td>{new Date(match.matchDate).toDateString()}</td>
                            <td>{match.stadium}</td>
                            <td>{match.homeTeam} {match.homeTeamScore}  : </td>
                            <td>{match.awayTeamScore} {match.awayTeam} </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}