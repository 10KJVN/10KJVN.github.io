/** Playing videos: which of the two files to use, and what to do after a page transition. The files: src/lib/media.ts. */

/** What a browser must be able to play for the `.av1.mp4` files. The others get the H.264 file. */
export const AV1_TYPE = 'video/mp4; codecs="av01.0.08M.08"';

/** For clips whose file is set by a script. A <video> with <source> elements chooses by itself. */
export const pickFile = (src: string, av1?: string): string =>
    av1 && document.createElement("video").canPlayType(AV1_TYPE) !== "" ? av1 : src;

/**
 * Page transitions build the next page with DOMParser. A video parsed there tries to load inside that inert document,
 * fails, and the browser never retries once the element is in the live page. This tells whether that happened,
 * for a `src` (which leaves an error) and for <source> elements (which only leave "no source"). Then call load().
 */
export const failedToLoad = (video: HTMLVideoElement): boolean =>
    video.error?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE;
