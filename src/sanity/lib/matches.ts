import {lookup,type Team} from '../teams'
import {client} from './client'

export type Fixture = {
  id:string;home:string;away:string;competition:string;round?:string;
  homeLogo?:string;awayLogo?:string;stadium?:string;broadcast?:string;
  kickoff?:string;week?:string;teamKey?:string;season?:string;played?:boolean;minutes?:number;goals?:number;assists?:number;homeScore?:number;awayScore?:number;
  status:'scheduled'|'finished'|'postponed'|'cancelled'
}
export async function getMatches():Promise<Fixture[]> {
  try {
    const {teams,matches}=await client.fetch<{teams:Team[];matches:Fixture[]}>(`{
      "teams":*[_type=="team" && defined(name) && defined(logo.asset)]{name,aliases,"logo":logo.asset->url},
      "matches":*[_type=="match" && defined(home) && defined(away) && defined(competition)] | order(coalesce(kickoff,week,"9999") asc){
      "id":_id,home,away,competition,round,stadium,broadcast,kickoff,week,teamKey,season,played,minutes,goals,assists,status,homeScore,awayScore,
      "homeLogo":homeLogo.asset->url,"awayLogo":awayLogo.asset->url
    }}`,{}, {next:{revalidate:60,tags:['matches']}})
    const logo=lookup(teams)
    return matches.map(m=>({...m,homeLogo:m.homeLogo||logo(m.home),awayLogo:m.awayLogo||logo(m.away)}))
  } catch(e) { console.error('Matches unavailable',e); return [] }
}
