let seekImpl: ((id: string) => void) | null = null;

export function registerStorySeek(fn: (id: string) => void) {
  seekImpl = fn;
  return () => {
    if (seekImpl === fn) seekImpl = null;
  };
}

export function seekStory(id: string) {
  if (!seekImpl) return false;
  seekImpl(id);
  return true;
}
