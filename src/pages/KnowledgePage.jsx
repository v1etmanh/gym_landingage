import React, { useState } from 'react';
import { PlayCircle, X } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import './KnowledgePage.css';

const knowledgeVideos = [
  {
    id: 1,
    videoSrc: '/information_video/VIDEO 1/VIDE0 1.mov',
    thumbnail: null, // No cover image for video 1
  },
  {
    id: 2,
    videoSrc: '/information_video/VIDEO 2/VIDE0 2.mp4',
    thumbnail: '/information_video/VIDEO 2/BÌA.png',
  },
  {
    id: 3,
    videoSrc: '/information_video/VIDE0 3/VIDEP 3.mp4',
    thumbnail: '/information_video/VIDE0 3/BÌA.png',
  },
];

const KnowledgePage = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const { t } = useLanguage();
  const videos = knowledgeVideos.map((video, index) => ({
    ...video,
    ...t.knowledge.videos[index],
  }));

  return (
    <div className="knowledge-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02514-HDR-Edit.jpg" alt="Knowledge" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>{t.knowledge.title}</h1>
          <p>{t.knowledge.subtitle}</p>
        </div>
      </section>

      {/* Video Grid */}
      <section className="section knowledge-grid-section">
        <div className="container">
          <h2 className="section-title text-center">{t.knowledge.sectionTitle}</h2>
          <p className="section-subtitle text-center">
            {t.knowledge.sectionSubtitle}
          </p>

          <div className="knowledge-grid">
            {videos.map((video) => (
              <div
                className="knowledge-card"
                key={video.id}
                onClick={() => setActiveVideo(video)}
              >
                <div className="knowledge-thumbnail">
                  {video.thumbnail ? (
                    <img src={video.thumbnail} alt={video.title} />
                  ) : (
                    <div className="thumbnail-placeholder">
                      <PlayCircle size={48} />
                    </div>
                  )}
                  <div className="play-overlay">
                    <PlayCircle size={56} className="play-icon" />
                  </div>
                </div>
                <div className="knowledge-info">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveVideo(null)}>
              <X size={24} />
            </button>
            <video
              controls
              autoPlay
              className="modal-video"
            >
              <source src={activeVideo.videoSrc} type="video/mp4" />
              {t.knowledge.unsupportedVideo}
            </video>
            <div className="modal-info">
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgePage;
