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

const totalWorkItems = workItems.length;

const Work = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const container = section.querySelector(".work-container") as HTMLElement | null;
    const track = section.querySelector(".work-flex") as HTMLElement | null;
    if (!container || !track) return;

    const getMetrics = () => {
      const boxes = track.querySelectorAll(".work-box");
      if (!boxes.length) return { translateX: 0, endDistance: 0 };

      const firstBox = boxes[0] as HTMLElement;
      const translateX = Math.max(track.scrollWidth - container.clientWidth, 0);
      const perCardScroll = Math.max(
        Math.round(firstBox.getBoundingClientRect().width * 0.9),
        260
      );
      const minByCardCount = perCardScroll * Math.max(boxes.length - 1, 0);
      const endDistance = Math.max(translateX + 40, minByCardCount);

      return { translateX, endDistance };
    };

    const tween = gsap.to(track, {
      x: () => -getMetrics().translateX,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getMetrics().endDistance}`,
        scrub: true,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        id: "work",
      },
    });

    ScrollTrigger.refresh();

    return () => {
      tween.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span> <small>({totalWorkItems})</small>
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
