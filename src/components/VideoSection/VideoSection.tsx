import { VideoFrame } from "@/components/VideoSection/VideoFrame";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage Video section — below About; plays Cloudinary second video.
 */
export function VideoSection() {
  return (
    <section
      id="video"
      aria-label="Product showcase video"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pb-8 dark:bg-[#0a0a0a] sm:pb-10 md:pb-12 lg:pb-14"
    >
      <div
        className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <VideoFrame />
      </div>
    </section>
  );
}
