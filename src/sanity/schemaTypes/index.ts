import {teamType} from './team'
import {matchType} from './match';
import {type SchemaTypeDefinition} from "sanity";

import {photoGalleryType} from "./photoGallery";
import {mediaType} from "./media";
import {careerType} from "./career";

export const schema: {
  types: SchemaTypeDefinition[];
} = {
  types: [
    photoGalleryType,
    matchType,
    teamType,
    mediaType,
    careerType,
  ],
};