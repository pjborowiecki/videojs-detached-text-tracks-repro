import { useCreateTextTrack } from '@videojs/react';
import { HlsVideo } from '@videojs/react/media/hls-video';
import { VideoPlayer, VideoSkin } from '@videojs/react/video';
import '@videojs/react/video/skin.css';
import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';

const SOURCES = {
  First: 'https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM.m3u8',
  Second: 'https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4.m3u8',
};

type Title = keyof typeof SOURCES;

function Chapters({ title }: { title: Title }) {
  const cues = useMemo(() => [{ startTime: 0, text: title }], [title]);

  useCreateTextTrack({ kind: 'chapters', label: title, cues });

  return null;
}

function App() {
  const [title, setTitle] = useState<Title>('First');

  return (
    <>
      <button type="button" onClick={() => setTitle(title === 'First' ? 'Second' : 'First')}>
        Next video
      </button>
      <p>
        Now playing: <output>{title}</output>
      </p>
      <VideoPlayer>
        <VideoSkin>
          <HlsVideo key={title} src={SOURCES[title]} muted playsInline />
        </VideoSkin>
        <Chapters title={title} />
      </VideoPlayer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
