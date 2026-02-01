import { Composition } from "remotion";
import { EmpireVideoComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
    return (
        <>
            <Composition
                id="EmpireVideo"
                component={EmpireVideoComposition}
                durationInFrames={300} // 10 sec default
                fps={30}
                width={1080}
                height={1920} // Portrait (Shorts/Reels)
                defaultProps={{
                    title: "Welcome to EmpireVideo",
                    imageUrls: [],
                    captions: []
                }}
            />
        </>
    );
};
