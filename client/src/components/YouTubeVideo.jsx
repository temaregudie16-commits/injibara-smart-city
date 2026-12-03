export default function YouTubeVideo({ title, description }) {
  return (
    <section className="youtube-video-section">
      <div className="youtube-video-heading">
        <span className="youtube-video-kicker">WATCH AND DISCOVER</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="youtube-video-frame">
        <iframe
          src="https://www.youtube-nocookie.com/embed/oukiSHzrovc"
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}