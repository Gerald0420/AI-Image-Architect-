import { ParameterCategory, type Parameters, type CameraSpec, type ArtStyleSpec } from './types';

export const CAMERA_DATA: CameraSpec[] = [
  {
    cameraType: 'Polaroid',
    model: 'Polaroid 600',
    filmSensor: '600 Instant Film',
    description: 'A classic instant film known for its higher ISO, producing sharper images with more saturated colors and better performance in lower light compared to SX-70 film, often with a slight cool or blueish tint.',
  },
  {
    cameraType: 'Polaroid',
    model: 'SX-70',
    filmSensor: 'SX-70 Instant Film',
    description: 'A vintage instant film with faded, dreamy colors, soft focus, and a tendency for warm yellow or cool blue casts.',
  },
  {
    cameraType: '35mm Film',
    model: 'Leica M3',
    filmSensor: 'Kodachrome 64',
    description: 'A legendary color reversal film celebrated for its sharp, fine grain, rich color saturation, and exceptional archival quality. It produces a vibrant, painterly look with famously deep, saturated reds, lush greens, and a distinct, slightly cinematic feel.',
  },
  {
    cameraType: '35mm Film',
    model: 'Leica M3',
    filmSensor: 'Fujichrome Velvia',
    description: 'A slide film renowned for its extremely vivid, high-contrast, and richly saturated colors. It produces dramatic images with deep blues, lush greens, and vibrant reds, perfect for impactful landscape and nature photography.',
  },
  {
    cameraType: '35mm Film',
    model: 'Leica M3',
    filmSensor: 'Kodak Ektachrome',
    description: 'A professional slide film known for its clean, sharp look and faithful, natural color reproduction. It renders images with a slight warmth and honest skin tones, making it a classic choice for photojournalism and documentary work.',
  },
  {
    cameraType: '35mm Film',
    model: 'Olympus Stylus',
    filmSensor: 'Kodak Gold 400',
    description: 'A classic consumer-grade film from the 90s, known for its warm, saturated colors, forgiving exposure, and a soft, nostalgic feel. It produces a noticeable but pleasant grain, perfect for capturing everyday moments with a distinct vintage look.',
  },
  {
    cameraType: '110 Pocket Camera',
    model: 'Kodak Ekralite',
    filmSensor: '110 Pocket Film',
    description: 'Produces a distinctively lo-fi, nostalgic image characteristic of 1980s snapshots. Expect significant film grain, soft focus, and vignetting due to the tiny negative size. Colors are often slightly faded with a warm cast, and photos taken with the built-in flash have a harsh, direct look.',
  },
  {
    cameraType: 'Box Camera',
    model: 'Kodak Brownie',
    filmSensor: 'Kodak Verichrome Pan',
    description: 'The quintessential black and white film of the mid-20th century. It creates images with a soft, classic monochrome look, beautiful tonal range, and a fine grain that gives a timeless, slightly nostalgic quality to family portraits and everyday scenes.',
  },
  {
    cameraType: 'Box Camera',
    model: 'Kodak Brownie',
    filmSensor: 'Panchromatic B&W Film',
    description: 'A black and white film sensitive to all colors of light, producing realistic and accurate tonal renditions. It creates a high-fidelity monochrome image with excellent detail, a full range of grays, and a clean, sharp appearance suitable for well-lit scenes.',
  },
  {
    cameraType: 'Early Digital',
    model: 'Nikon Coolpix',
    filmSensor: '2.0 Megapixel CCD Sensor',
    description: "Image from an early 2000s digital camera. The photo has a distinct 2.0-megapixel quality, resulting in soft details and visible pixels upon close inspection. Expect characteristics of a CCD sensor, including slightly oversaturated colors and a 'bloom' effect on highlights. Photos taken with the harsh, built-in flash will have sharp shadows and potential for red-eye.",
  },
  {
    cameraType: 'Modern Smartphone',
    model: 'iPhone 15 or similar',
    filmSensor: 'Computational Photography',
    description: 'Image captured with a modern high-end smartphone. The photo is exceptionally sharp, clear, and detailed, with a wide dynamic range thanks to advanced HDR processing. Colors are vibrant and true-to-life, and there is a complete lack of digital noise. The image has a sophisticated, computationally-perfected quality, often with a subtle, artificially created shallow depth of field (Portrait Mode) that isolates the subject with a pleasingly blurred background.',
  },
];

export const ART_STYLES_DATA: ArtStyleSpec[] = [
  { name: 'Patrick Nagel Art Style', description: 'High contrast, minimalist graphic illustration featuring elegant and stylized women with bold lines, flat planes of color, and limited palettes (often black, white, and vibrant hues like red or pink). Clean, precise forms; sleek black hair, paper-white skin, sharp features, squared-off eyes. Glamorous, sophisticated, inspired by Art Deco and Japanese woodblock prints; distinctly 1980s aesthetic.' },
  { name: 'Pixel Art', description: 'Digital art style characterized by deliberately visible pixels, reminiscent of early video games and computer graphics. Utilizes limited color palettes, simplified forms, and a retro, nostalgic appearance.' },
  { name: 'Photorealistic', description: 'Artistic depiction aiming for extreme realism, closely resembling high-resolution photography. Emphasis on precise detail, realistic textures, accurate lighting, and lifelike proportions.' },
  { name: 'Anime/Manga Style', description: 'Distinctive Japanese art style featuring exaggerated facial features, expressive eyes, vibrant colors, dynamic poses, and detailed backgrounds. Often conveys emotional storytelling and stylized characters.' },
  { name: 'Watercolor', description: 'Painting technique known for transparency and fluidity, utilizing diluted pigments on textured paper. Soft edges, gentle blending, delicate washes, and an overall light, airy feel. Colors may bleed and blend organically, giving an impressionistic effect.' },
  { name: 'Oil Painting', description: 'Traditional painting medium utilizing oil-based pigments known for rich textures, vibrant colors, layered depth, and long drying times. Allows blending and detailed, expressive brushwork; capable of highly realistic to impressionistic renderings.' },
  { name: 'Digital Illustration', description: 'Artwork created digitally using software and graphic tablets. Highly versatile, ranging from realistic renderings to highly stylized forms. Precise control over color, texture, and detail with polished, professional finishes.' },
  { name: 'Comic Book Style', description: 'Bold, dynamic illustrations characterized by strong outlines, vivid colors, exaggerated expressions, action-driven compositions, and the frequent use of speech bubbles or narrative boxes. Evokes storytelling and sequential action.' },
  { name: 'Vintage/Retro', description: 'Art styles deliberately evoking past eras, featuring muted color palettes, aged textures, worn or distressed finishes, and nostalgic design elements. May reference specific decades such as the 1950s, 1960s, or 1970s aesthetics.' },
  { name: 'Minimalist', description: 'Emphasis on simplicity, clean lines, limited color palettes, and a reduction of detail to essential forms. Strives for clarity, elegance, and functional design, avoiding unnecessary embellishments.' },
  { name: 'Cyberpunk', description: 'Futuristic and dystopian style blending high-tech, neon-lit urban landscapes with gritty, industrial environments. Themes often include advanced technology, cybernetic enhancements, digital overlays, neon lighting, and dark, moody atmospheres.' },
  { name: 'Steampunk', description: 'Retro-futuristic style inspired by Victorian-era industrial aesthetics. Features gears, brass, copper, mechanical contraptions, steam-powered machinery, and vintage attire. A blend of historical and speculative elements.' },
  { name: 'Da Vinci Resolve Style', description: 'Art style emphasizing bold brush strokes, dramatic splatters, high-contrast visuals, and dynamic composition. Often utilized in cinematic grading and visual effects to convey intensity, depth, and powerful emotional resonance. Known for striking visual impact and a distinctive, artistic flair.' },
  { name: '1950s Color Illustration', description: 'Bright, cheerful illustrations typical of mid-20th-century advertising and print media. Features vibrant, flat colors, clear outlines, simplified yet expressive characters, and an overall nostalgic and optimistic aesthetic.' },
  { name: '3D Animation', description: 'Still image capturing the essence of 3D stylized animation, focusing on expressive characters and richly detailed, immersive environments. Characters have distinctive, exaggerated features designed for emotional impact and relatability, emphasizing emotion through facial expressions and body language. Environment showcases meticulous attention to texture, lighting, and depth with cinematic lighting, smooth 3D shading, and vibrant, carefully chosen color palettes.' },
];

export const COMPOSITION_DEFINITIONS: Record<string, string> = {
  "Rule of thirds": "The image is divided into nine equal parts, and important elements are placed along the dividing lines or their intersections to create balance.",
  "Centered composition": "The main subject is placed in the center of the frame, creating a sense of stability, symmetry, and directness.",
  "Leading lines": "Uses natural or man-made lines (like roads or fences) to guide the viewer's eye towards a specific point of interest.",
  "Symmetry and patterns": "Features a balanced arrangement of elements, often mirrored, or repeating elements to create visual rhythm and harmony.",
  "Frame within a frame": "Uses elements in the scene (like a window or archway) to create a secondary frame around the main subject, adding depth and context.",
  "Golden ratio": "A composition based on a spiral pattern derived from the golden ratio, creating a natural and aesthetically pleasing flow.",
  "Dynamic diagonal lines": "Employs diagonal lines to create a sense of movement, energy, and tension within the image.",
  "Minimalist composition": "Focuses on simplicity, using very few elements and often significant negative space to make a strong, clean statement.",
};

export const ANGLE_DEFINITIONS: Record<string, string> = {
  "Eye-level shot": "a shot taken from a normal human eye height, creating a neutral and relatable perspective.",
  "Low-angle shot": "the camera is placed below the subject, pointing upwards, making the subject appear powerful, grand, or intimidating.",
  "High-angle shot": "the camera looks down on the subject from above, which can make the subject seem vulnerable, small, or insignificant.",
  "Dutch angle": "the camera is tilted to one side, creating a sense of unease, disorientation, or dynamic tension.",
  "Bird's-eye view": "a shot taken from directly overhead, providing a god-like, omniscient perspective and revealing spatial relationships.",
  "Worm's-eye view": "an extreme low-angle shot from ground level, offering a dramatic and unusual perspective of the world from below.",
  "Over-the-shoulder shot": "filmed from behind a character's shoulder, often used in conversations to connect the viewer with the on-screen character's perspective.",
};

export const PARAMETER_OPTIONS: Record<string, string[]> = {
  [ParameterCategory.ART_CATEGORY]: [
    "Photographic",
    "Artistic Style",
  ],
  [ParameterCategory.COMPOSITION]: [
    "Rule of thirds",
    "Centered composition",
    "Leading lines",
    "Symmetry and patterns",
    "Frame within a frame",
    "Golden ratio",
    "Dynamic diagonal lines",
    "Minimalist composition",
  ],
  [ParameterCategory.ART_STYLE]: ART_STYLES_DATA.map(style => style.name),
  [ParameterCategory.ANGLE]: [
    "Eye-level shot",
    "Low-angle shot",
    "High-angle shot",
    "Dutch angle",
    "Bird's-eye view",
    "Worm's-eye view",
    "Over-the-shoulder shot",
  ],
};

export const INITIAL_PARAMETERS: Parameters = {
  [ParameterCategory.SUBJECT]: '',
  [ParameterCategory.COMPOSITION]: PARAMETER_OPTIONS[ParameterCategory.COMPOSITION][0],
  [ParameterCategory.ART_CATEGORY]: PARAMETER_OPTIONS[ParameterCategory.ART_CATEGORY][0],
  [ParameterCategory.ART_STYLE]: '',
  [ParameterCategory.ANGLE]: '',
};
