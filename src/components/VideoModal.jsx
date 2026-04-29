import { useEffect } from 'react';

function isYouTube(url) {
  return url && (url.includes('youtube.com') || url.includes('youtu.be'));
}

function toYouTubeEmbed(url) {
  // https://youtu.be/ID or https://www.youtube.com/watch?v=ID
  const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1` : url;
}

export default function VideoModal({ src, videoUrl, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-dark/95 z-50 flex flex-col"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-5 text-light text-2xl z-10 active-scale"
        aria-label="Close"
      >
        ✕
      </button>

      {/* Content */}
      <div
        className="flex-1 flex items-center justify-center p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {videoUrl ? (
          isYouTube(videoUrl) ? (
            <iframe
              src={toYouTubeEmbed(videoUrl)}
              title="Service video"
              className="w-full rounded"
              style={{ aspectRatio: '9/16', maxHeight: '80vh' }}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              src={videoUrl}
              autoPlay
              controls
              playsInline
              className="w-full rounded"
              style={{ maxHeight: '80vh' }}
            />
          )
        ) : (
          /* Fallback: fullscreen image */
          <img
            src={src}
            alt="Look preview"
            className="w-full object-contain rounded"
            style={{ maxHeight: '80vh' }}
          />
        )}
      </div>
    </div>
  );
}
