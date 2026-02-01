import { AbsoluteFill, Img, useCurrentFrame, interpolate } from "remotion";

export const EmpireVideoComposition = ({ title, imageUrls, captions }: any) => {
    const frame = useCurrentFrame();
    const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill className="bg-black text-white flex items-center justify-center">
            <h1 style={{ opacity }} className="text-6xl font-bold text-center p-10">
                {title}
            </h1>
            {/* Logic to display images and captions based on time would go here */}
        </AbsoluteFill>
    );
};
