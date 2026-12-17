import {client} from '@/sanity/lib/client';
import Platinum from './Platinum';
import {Media} from '@/components/home/Media';
import {getCareer} from '@/sanity/lib/career';
import {getHomepagePhotos} from '@/sanity/lib/photos';
import {getMatches} from '@/sanity/lib/matches';

export const revalidate = 60;
export default async function Home(){
  const [career,gallery,matches,cover]=await Promise.all([getCareer(),getHomepagePhotos(),getMatches(),client.fetch<string | null>('*[_id=="7450baa3-b63e-4dc1-af33-b596e3dc06d4"][0].mediaCover.asset->url',{}, {next:{revalidate:60}}).catch(()=>null)]);
  return <Platinum cover={cover||undefined} career={career} gallery={gallery} matches={matches} now={Date.now()}><Media/></Platinum>;
}
