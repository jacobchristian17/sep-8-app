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
    getLeaderboard() {
        const results = this.#generateResult();

        const sorted = this.#sortLeaderboard(results);


        // Final output form
        const finalizedOutput = sorted.map((t) => ({
            teamName: t.name,
            matchesPlayed: t.matchPlayed,
            goalsFor: t.goalsFor,
            goalsAgainst: t.goalsAgainst,
            points: t.points
        }))

        return finalizedOutput;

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

    /**
     * Factory method that hydrates and computes for the results based on data from mock server
     * @returns {Object} An object containing {teamName: stats} value pair
     */
    #generateResult() {
        const result = {};
        const resultsTemplate = {
            matchPlayed: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            points: 0,
            teamName: "",
        }
        const matches = this.matches;
        for (let match of matches) {
            const { homeTeam, awayTeam, homeTeamScore, awayTeamScore, matchPlayed } = match;
            if (!matchPlayed) continue;

            if (!result[homeTeam]) {
                result[homeTeam] = { ...resultsTemplate };
            }
            result[homeTeam]["matchPlayed"] += 1;
            result[homeTeam]["name"] = homeTeam;
            result[homeTeam]["goalsFor"] += homeTeamScore;
            result[homeTeam]["goalsAgainst"] += awayTeamScore;

            if (!result[awayTeam]) {
                result[awayTeam] = { ...resultsTemplate };
            }
            result[awayTeam]["matchPlayed"] += 1;
            result[awayTeam]["name"] = awayTeam;
            result[awayTeam]["goalsFor"] += awayTeamScore;
            result[awayTeam]["goalsAgainst"] += homeTeamScore;



            if (homeTeamScore === awayTeamScore) {
                result[homeTeam]["points"] += 1
                result[awayTeam]["points"] += 1

            } else if (homeTeamScore > awayTeamScore) {
                result[homeTeam]["points"] += 3
            } else {
                result[awayTeam]["points"] += 3
            }

        }

        return result;
    }

    /**
     * 
     * @param {Object} result contains the data to be sorted and transformed
     * @returns Array of the sorted object by rules of this exam
     */
    #sortLeaderboard(result) {
        const teams = Object.values(result)
            .map(t => ({
                ...t,
                goalDiff: (t.goalsFor ?? 0) - (t.goalsAgainst ?? 0)
            }))
        const buckets = new Map();
        for (const team of teams) {
            if (!buckets.has(team.points))
                buckets.set(team.points, []);
            buckets.get(team.points).push(team)
        }
        const pointTotalsDescending = [...buckets.keys()].sort((a, b) => b - a)

        const computeH2HPoints = (subset) => {
            if (!this.matches) return Object.fromEntries(subset.map(
                n => [n, 0]
            ))
            const set = new Set(subset);
            const h2h = Object.fromEntries(subset.map((n) => [n, 0]))
            const pointsFrom = (a, b) => (a > b ? [3, 0] : a < b ? [0, 3] : [1, 1])

            for (const match of this.matches) {
                if (!match.matchPlayed) continue;
                const { homeTeam, awayTeam, homeTeamScore, awayTeamScore } = match
                if (set.has(homeTeam) && set.has(awayTeam)) {
                    const [pH, pA] = pointsFrom(homeTeamScore, awayTeamScore);
                    h2h[homeTeam] += pH
                    h2h[awayTeam] += pA;
                }
            }

            return h2h;
        }

        let sorted = [];
        for (const points of pointTotalsDescending) {
            const bucket = buckets.get(points);
            if (bucket.length === 1) {
                sorted.push(bucket[0]);
                continue
            }

            const names = bucket.map(t => t.name);
            const head2Head = computeH2HPoints(names);

            bucket.sort((a, b) => {
                const byH2H = (head2Head[b.name] ?? 0) - (head2Head[a.name] ?? 0);
                if (byH2H !== 0) return byH2H;

                const byGD = b.goalDiff - a.goalDiff;
                if (byGD !== 0) return byGD;

                const byGF = b.goalsFor - a.goalsFor;
                if (!byGF !== 0) return byGF;

                return a.name.localeCompare(b.name);
            })
            sorted.push(...bucket)
        }

        return sorted;
    }
}

export default LeagueService;