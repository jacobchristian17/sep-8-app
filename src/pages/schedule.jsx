import { useEffect, useState } from "react";
import { useAuthContext } from "../context/AuthContext"
import LeagueService from "../services/LeagueService";
import { useAPIContext } from "../context/APIContext";

export default function Schedule() {
    const accessToken = useAuthContext();
    const { toggleLoading } = useAPIContext();
    const [league, setLeague] = useState(null);
    const [matches, setMatches] = useState([]);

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
            setMatches(newLeague.getMatches());
        } catch (error) {
            alert(error);
        }
        toggleLoading();

    }

    function formatDate(dt) {
        const date = new Date(dt);
        const day = date.getDate();
        const month = date.getMonth() + 1; //month index starts with 0
        const year = date.getFullYear();
        const hh = String(date.getHours()).padStart(2, "0");
        const mm = String(date.getMinutes()).padStart(2, "0");
        // return `${day}.${month}.${year} ${hh}:${mm}`
        return (
            <>
                <span>{`${day}.${month}.${year}`}</span> <br />
                <span>{`${hh}:${mm}`}</span>
            </>
        )
    }

    return (
        <div className="page-container">
            <h1>League Schedule</h1>
            <table>
                <thead>
                    <tr>
                        <th className="hide-mobile align-right date-time">Date/Time</th>
                        <th className="hide-tablet">Stadium</th>
                        <th className="align-right">Home Team</th>
                        <th className="score"></th>
                        <th>Away Team</th>
                    </tr>
                </thead>
                <tbody>
                    {matches?.map((match, i) => (
                        <tr key={"match_" + i}>
                            <td className="hide-mobile align-right date-time">{formatDate(match.matchDate)}</td>
                            <td className="hide-tablet">{match.stadium}</td>
                            <td className="bold">
                                <div className="team-container">
                                    {match.homeTeam}
                                    <img className="country-flag" src={`https://flagsapi.codeaid.io/${match.homeTeam}.png`} alt={match.homeTeam + " Flag icon"} />

                                </div>
                            </td>
                            <td className="bold score">
                                {match.homeTeamScore}  : {match.awayTeamScore}
                            </td>
                            <td className="bold">
                                <div className="team-container away">
                                    <img className="country-flag" src={`https://flagsapi.codeaid.io/${match.awayTeam}.png`} alt={match.homeTeam + " Flag icon"} />
                                    {match.awayTeam}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}