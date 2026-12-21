type Props = {
  libraryId: string;
  videoId: string;
  title?: string;
};

export default function BunnyPlayer({ libraryId, videoId, title }: Props) {
  const src = `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?autoplay=false&preload=true&responsive=true`;

  return (
    <div className="bunny-player">
      <iframe
        src={src}
        title={title || "Course video"}
        loading="lazy"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
