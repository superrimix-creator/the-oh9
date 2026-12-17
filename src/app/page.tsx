import Platinum from './Platinum';
import {Media} from '@/components/home/Media';
import {getCareer} from '@/sanity/lib/career';
import {getHomepagePhotos} from '@/sanity/lib/photos';
import {getMatches} from '@/sanity/lib/matches';

export const revalidate = 60;
export default async function Home(){
  const [career,gallery,matches]=await Promise.all([getCareer(),getHomepagePhotos(),getMatches()]);
  return <Platinum career={career} gallery={gallery} matches={matches} now={Date.now()}><Media/></Platinum>;
}
