import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import workVideos from "../data/workVideos";

gsap.registerPlugin(useGSAP);

const fallbackImage = "/images/placeholder.webp";

const workItems = workVideos.map((videoItem) => ({
  title: videoItem.name || "Project",
  category: "Video Editing & AI Automation",
  tools: "Premiere Pro, After Effects, AI Tools, Automation",
  image: fallbackImage,
  video: videoItem.url,
}));

const Work = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const container = section.querySelector(".work-container") as HTMLElement | null;
    const track = section.querySelector(".work-flex") as HTMLElement | null;
    if (!container || !track) return;

    const getTranslateX = () => {
      const boxes = track.querySelectorAll(".work-box");
      if (!boxes.length) return 0;

      const lastBox = boxes[boxes.length - 1] as HTMLElement;
      const trackStyles = window.getComputedStyle(track);
      const paddingRight = parseFloat(trackStyles.paddingRight) || 0;
      const endBuffer = 220;

      const distance =
        lastBox.offsetLeft + lastBox.offsetWidth + paddingRight - container.clientWidth;
      return Math.max(distance + endBuffer, 0);
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(track, {
      x: () => -getTranslateX(),
      ease: "none",
    });

    ScrollTrigger.refresh();

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {(workItems.length ? workItems : [...Array(6)].map(() => null)).map(
            (item, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{item?.title || "Project Name"}</h4>
                    <p>{item?.category || "Category"}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{item?.tools || "Javascript, TypeScript, React, Threejs"}</p>
              </div>
              <WorkImage image={item?.image || fallbackImage} alt={item?.title || ""} video={item?.video} />
            </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
