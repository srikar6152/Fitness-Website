import React, { useEffect, useState } from 'react';
import { fetchYoutubeVideos } from '../services/api';

export default function YoutubeVideos({ exerciseName }) {
  const [videos, setVideos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    if (!exerciseName) return;
    setLoading(true);
    fetchYoutubeVideos(exerciseName)
      .then(setVideos)
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, [exerciseName]);

  if (loading) return (
    <div className="loader-wrap" style={{ padding: 40 }}>
      <div className="loader" />
    </div>
  );

  if (!videos.length) return (
    <div className="empty">
      <div className="icon">🎥</div>
      <h3>No videos found</h3>
    </div>
  );

  return (
    <div className="videos-grid">
      {videos.map(v => {
        const id = v.id.videoId;
        return (
          <div key={id} className="video-card">
            {playing === id ? (
              <iframe
                width="100%"
                style={{ aspectRatio: '16/9', display: 'block' }}
                src={`https://www.youtube.com/embed/${id}?autoplay=1`}
                title={v.snippet.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="video-thumb" onClick={() => setPlaying(id)}>
                <img
                  src={v.snippet.thumbnails.medium.url}
                  alt={v.snippet.title}
                  loading="lazy"
                />
                <div className="video-play">
                  <div className="play-icon">▶</div>
                </div>
              </div>
            )}
            <div className="video-info">
              <div className="video-title">{v.snippet.title}</div>
              <div className="video-channel">{v.snippet.channelTitle}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
