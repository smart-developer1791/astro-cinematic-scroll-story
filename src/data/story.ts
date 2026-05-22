export interface StoryChapter {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  overlayColor: string;
  alignment: 'left' | 'right' | 'center';
  bgGraphic: string;
}

export const storyChapters: StoryChapter[] = [
  {
    id: "chapter-1",
    title: "The Genesis",
    subtitle: "Where it all began",
    content: "In the silent depths of the digital cosmos, a spark ignited. Lines of code coalesced into structural elegance, defining the very fabric of our new reality. It wasn't just development; it was architectural genesis.",
    overlayColor: "from-blue-950/60",
    alignment: "left",
    bgGraphic: `<svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full opacity-[0.03] scale-150 transform transition-transform duration-[20s] ease-linear origin-center"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="0.5"/><circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="0.2" stroke-dasharray="2,2"/></svg>`
  },
  {
    id: "chapter-2",
    title: "The Architect's Vision",
    subtitle: "Crafting the invisible",
    content: "Twenty years of mastery distilled into milliseconds of execution. Every function a deliberate stroke, every component a masterful composition. Performance is not a feature, it is the fundamental physics of this universe.",
    overlayColor: "from-purple-950/60",
    alignment: "right",
    bgGraphic: `<svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full opacity-[0.03] scale-[2] transform transition-transform duration-[30s] ease-linear origin-center"><rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" stroke-width="0.5" transform="rotate(45 50 50)"/><rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" stroke-width="0.2" stroke-dasharray="1,4"/></svg>`
  },
  {
    id: "chapter-3",
    title: "The Pinnacle",
    subtitle: "Ascension to the edge",
    content: "We stand at the precipice of static excellence. The hybrid web fades, leaving behind pure, unadulterated speed. An experience seamlessly interwoven with the user's intent. This is the cinematic web.",
    overlayColor: "from-amber-950/50",
    alignment: "center",
    bgGraphic: `<svg viewBox="0 0 100 100" class="absolute inset-0 w-full h-full opacity-[0.04] scale-[2.5] transform transition-transform duration-[40s] ease-linear origin-bottom"><polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" stroke-width="0.5"/><polygon points="50,30 75,80 25,80" fill="none" stroke="currentColor" stroke-width="0.2"/></svg>`
  }
];
