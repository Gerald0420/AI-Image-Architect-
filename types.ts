export enum ParameterCategory {
  SUBJECT = 'subject',
  COMPOSITION = 'composition',
  ART_CATEGORY = 'artCategory',
  ART_STYLE = 'artStyle',
  ANGLE = 'angle',
}

export interface Parameters {
  [ParameterCategory.SUBJECT]: string;
  [ParameterCategory.COMPOSITION]: string;
  [ParameterCategory.ART_CATEGORY]: string;
  [ParameterCategory.ART_STYLE]: string;
  [ParameterCategory.ANGLE]: string;
}

export type Orientation = 'Portrait' | 'Landscape' | 'Square';
export type AspectRatio = '9:16' | '16:9' | '1:1';

export interface CameraSpec {
  cameraType: string;
  model: string;
  filmSensor: string;
  description: string;
}

export interface ArtStyleSpec {
  name: string;
  description: string;
}
