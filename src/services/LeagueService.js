import axios from "axios";

/**
 * A class representing a service that processes the data for match schedule
 * and generates leaderboard.
 * 
 * NOTE: MAKE SURE TO IMPLEMENT ALL EXISITNG METHODS BELOW WITHOUT CHANGING THE INTERFACE OF THEM, 
 *       AND PLEASE DO NOT RENAME, MOVE OR DELETE THIS FILE.  
 * 
 *       ADDITIONALLY, MAKE SURE THAT ALL LIBRARIES USED IN THIS FILE FILE ARE COMPATIBLE WITH PURE JAVASCRIPT
 * 
 */
class LeagueService {

    /**
     * Sets the match schedule.
     * Match schedule will be given in the following form:
     * [
     *      {
     *          matchDate: [TIMESTAMP],
     *          stadium: [STRING],
     *          homeTeam: [STRING],
     *          awayTeam: [STRING],
     *          matchPlayed: [BOOLEAN],
     *          homeTeamScore: [INTEGER],
     *          awayTeamScore: [INTEGER]
     *      },
     *      {
     *          matchDate: [TIMESTAMP],
     *          stadium: [STRING],
     *          homeTeam: [STRING],
     *          awayTeam: [STRING],
     *          matchPlayed: [BOOLEAN],
     *          homeTeamScore: [INTEGER],
     *          awayTeamScore: [INTEGER]
     *      }    
     * ]
     * 
     * @param {Array} matches List of matches.
     */
    setMatches(matches) {
        this.matches = matches;
    }

    /**
     * Returns the full list of matches.
     * 
     * @returns {Array} List of matches.
     */
    getMatches() {
        console.log(this.matches);
        return this.matches;
    }

    /**
     * Returns the leaderboard in a form of a list of JSON objecs.
     * 
     * [     
     *      {
     *          teamName: [STRING]',
     *          matchesPlayed: [INTEGER],
     *          goalsFor: [INTEGER],
     *          goalsAgainst: [INTEGER],
     *          points: [INTEGER]     
     *      },      
     * ]       
     * 
     * @returns {Array} List of teams representing the leaderboard.
     */
    getLeaderboard(arr = []) {
        /**
         * [
    {
        "matchDate": 1743166597000,
        "stadium": "Maracanã",
        "homeTeam": "Brazil",
        "awayTeam": "Serbia",
        "matchPlayed": true,
        "homeTeamScore": 1,
        "awayTeamScore": 0
    },
    {
        "matchDate": 1743166597000,
        "stadium": "Stade de Suisse",
        "homeTeam": "Switzerland",
        "awayTeam": "Serbia",
        "matchPlayed": true,
        "homeTeamScore": 2,
        "awayTeamScore": 2
    },
        /********************
         * homeTeamScore === awayTeamScore 
         *   ? draw 
         *   : homeTeamScore > awayTeamScore
         *     ? home
         *     : away
         */



        /******************************
         * Object map {
         *  "country": { results },
         *  "Brazil": {win: 1, draw: 1},
         * }
         */
        const results = {};
        const resultsTemplate = {
            matchPlayed: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            points: 0,
        }
        const matches = this.matches;
        for (let match of matches) {
            const { homeTeam, awayTeam, homeTeamScore, awayTeamScore } = match;

            // Hydrate state
            if (!results[homeTeam]) {
                results[homeTeam] = {...resultsTemplate};
            }
            results[homeTeam]["matchPlayed"] += 1;
            results[homeTeam]["goalsFor"] += homeTeamScore;
            results[homeTeam]["goalsAgainst"] += awayTeamScore;

            if (!results[awayTeam]) {
                results[awayTeam] = {...resultsTemplate};
            }
            results[awayTeam]["matchPlayed"] += 1;
            results[awayTeam]["goalsFor"] += awayTeamScore;
            results[awayTeam]["goalsAgainst"] += homeTeamScore;



            if (homeTeamScore === awayTeamScore) {
                results[homeTeam]["points"] += 1
                results[awayTeam]["points"] += 1

            } else if (homeTeamScore > awayTeamScore) {
                results[homeTeam]["points"] += 3
            } else {
                results[awayTeam]["points"] += 3
            }
            console.log(match);

        }
        console.log(results)
        return results;

    }

    /**
     * Asynchronic function to fetch the data from the server and set the matches.
     */
    async fetchData(token) {
        const response = await axios.get("http://localhost:3001/api/v1/getAllMatches", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        this.setMatches(response.data.matches);
    }
}

export default LeagueService;