export enum Motion {
  /** Keyframes bring the drawer in, a transition takes it out again. */
  Drawer = "translate-x-full transition-[translate,display,overlay] transition-discrete duration-250 ease-in open:translate-x-0 open:animate-slide-in open:backdrop:animate-fade-in motion-reduce:transition-none motion-reduce:open:animate-none motion-reduce:open:backdrop:animate-none",
}
