import {client} from './client'

export type Fixture = {
  id:string;home:string;away:string;competition:string;round?:string;
  homeLogo?:string;awayLogo?:string;stadium?:string;broadcast?:string;
  kickoff:string;homeScore?:number;awayScore?:number;
  status:'scheduled'|'finished'|'postponed'|'cancelled'
}
export async function getMatches():Promise<Fixture[]> {
  try {
    return await client.fetch<Fixture[]>(`*[_type=="match" && defined(kickoff) && defined(home) && defined(away) && defined(competition)] | order(kickoff asc){
      "id":_id,home,away,competition,round,stadium,broadcast,kickoff,status,homeScore,awayScore,
      "homeLogo":homeLogo.asset->url,"awayLogo":awayLogo.asset->url
    }`,{}, {next:{revalidate:60,tags:['matches']}})
  } catch(e) { console.error('Matches unavailable',e); return [] }
}
