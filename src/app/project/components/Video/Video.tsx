import styles from "./video.module.scss";

interface Props {
  embedVideoLink: string;
}

const Video = ({ embedVideoLink }: Props) => {
  return (
    <div className={styles.videoContainer}>
      <iframe
        className={styles.video}
        style={{ border: "none" }}
        src={embedVideoLink}
        title="YouTube video player"
        width="90%"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
      />
    </div>
  );
};

export default Video;
