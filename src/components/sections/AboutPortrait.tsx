import { ThreeImage } from "@/components/three/ThreeImage";
import { personalInfo } from "@/lib/data";

export function AboutPortrait() {
  return (
    <figure className="glass mx-auto w-full max-w-[290px] rounded-3xl p-3 shadow-xl lg:mx-0">
      <ThreeImage
        src={personalInfo.avatarUrl}
        alt={personalInfo.fullName}
        sizes="(max-width: 350px) 85vw, 290px"
        effect="portrait"
        className="relative aspect-[4/5] overflow-hidden rounded-2xl"
      />
    </figure>
  );
}
