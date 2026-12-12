import { useEffect, useState, type ComponentPropsWithoutRef, type Ref } from 'react';

type CampVideoProps = ComponentPropsWithoutRef<'video'> & {
  videoRef?: Ref<HTMLVideoElement>;
};

export function CampVideo({ className = '', poster, src, videoRef, onLoadedData, onPlaying, onError, onEmptied, ...props }: CampVideoProps) {
  const [frameSource, setFrameSource] = useState<string>();
  const ready = Boolean(src && frameSource === src);

  useEffect(() => {
    setFrameSource(undefined);
  }, [src]);

  return (
    <span className={`camp-video-frame ${className}`} data-ready={ready}>
      {poster && <img className="camp-video-poster" src={poster} alt="" aria-hidden="true" />}
      <video
        {...props}
        ref={videoRef}
        className="camp-video-player"
        src={src}
        poster={poster}
        onLoadedData={event => {
          if (event.currentTarget.readyState >= 2) setFrameSource(src);
          onLoadedData?.(event);
        }}
        onPlaying={event => {
          const element = event.currentTarget;
          const showFrame = () => {
            if (!element.error && element.readyState >= 2) setFrameSource(src);
          };
          if (element.requestVideoFrameCallback) element.requestVideoFrameCallback(showFrame);
          else showFrame();
          onPlaying?.(event);
        }}
        onError={event => {
          setFrameSource(undefined);
          onError?.(event);
        }}
        onEmptied={event => {
          setFrameSource(undefined);
          onEmptied?.(event);
        }}
      />
    </span>
  );
}
