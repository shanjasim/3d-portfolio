import { useMemo, useRef, useState } from "react";
import {
  MdArrowOutward,
  MdDownload,
  MdFullscreen,
  MdPause,
  MdPlayArrow,
  MdVolumeOff,
  MdVolumeUp,
} from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const downloadName = useMemo(() => {
    if (!props.video) return "portfolio-video.mp4";
    const sourceName = props.video.split("/").pop() || "portfolio-video.mp4";
    return sourceName.includes(".") ? sourceName : `${sourceName}.mp4`;
  }, [props.video]);

  const togglePlay = async () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      await videoRef.current.play();
      setIsPlaying(true);
      return;
    }
    videoRef.current.pause();
    setIsPlaying(false);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleFullscreen = async () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await videoRef.current.requestFullscreen();
  };

  const handleMouseEnter = () => {
    if (props.video && videoRef.current) {
      void videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    if (props.video && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <div className="work-image">
      <div
        className="work-image-in"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor={"disable"}
      >
        {props.link && (
          <a
            className="work-link"
            href={props.link}
            target="_blank"
            rel="noreferrer"
          >
            <MdArrowOutward />
          </a>
        )}
        {props.video ? (
          <>
            <video
              ref={videoRef}
              src={props.video}
              muted
              playsInline
              loop
              preload="metadata"
            ></video>
            <div className="work-controls">
              <button type="button" onClick={togglePlay} aria-label="Play or pause">
                {isPlaying ? <MdPause /> : <MdPlayArrow />}
              </button>
              <button type="button" onClick={toggleMute} aria-label="Mute or unmute">
                {isMuted ? <MdVolumeOff /> : <MdVolumeUp />}
              </button>
              <button type="button" onClick={handleFullscreen} aria-label="Fullscreen">
                <MdFullscreen />
              </button>
              <a href={props.video} download={downloadName} aria-label="Download video">
                <MdDownload />
              </a>
            </div>
          </>
        ) : (
          <img src={props.image} alt={props.alt} />
        )}
      </div>
    </div>
  );
};

export default WorkImage;
