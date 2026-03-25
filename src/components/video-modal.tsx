import { createPortal } from "react-dom";

type PropsType = {
  isOpen: boolean;
  onClose: () => void;
} & (
    | {
      channel: "youtube";
      videoId: string;
    }
    | {
      channel?: "custom";
      src: string;
    }
  );

export default function VideoModal({ isOpen, onClose, ...props }: PropsType) {
  if (!isOpen) return null;

  const isYoutube = props.channel === "youtube";
  const src = isYoutube 
    ? `https://www.youtube.com/embed/${props.videoId}`
    : props.src;

  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="relative w-full max-w-4xl bg-gray-900">
        <button
          onClick={onClose}
          className="absolute -top-2 -right-4 translate-x-full text-7xl leading-none text-white cursor-pointer"
        >
          <span className="sr-only">Close modal</span>
          &times;
        </button>
        {isYoutube ? (
          <iframe 
            width="100%" 
            height="500" 
            src={src} 
            allowFullScreen 
          />
        ) : (
          <video 
            width="100%" 
            height="500" 
            controls 
            autoPlay
            className="w-full bg-black"
          >
            <source src={src} type="video/mp4" />
            Tu navegador no soporta la reproducción de video.
          </video>
        )}
      </div>
    </div>,
    document.body,
  );
}
