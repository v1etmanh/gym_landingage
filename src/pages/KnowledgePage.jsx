import React, { useState } from 'react';
import { PlayCircle, X } from 'lucide-react';
import './KnowledgePage.css';

const knowledgeVideos = [
  {
    id: 1,
    title: 'Kiến Thức Tập Luyện — Tập 1',
    description: 'Hướng dẫn cơ bản cho người mới bắt đầu: kỹ thuật, tư thế, và cách tránh chấn thương khi tập gym.',
    videoSrc: '/information_video/VIDEO 1/VIDE0 1.mov',
    thumbnail: null, // No cover image for video 1
  },
  {
    id: 2,
    title: 'Kiến Thức Tập Luyện — Tập 2',
    description: 'Dinh dưỡng thể hình: cách xây dựng thực đơn tăng cơ giảm mỡ hiệu quả từ chuyên gia VIO.',
    videoSrc: '/information_video/VIDEO 2/VIDE0 2.mp4',
    thumbnail: '/information_video/VIDEO 2/BÌA.png',
  },
  {
    id: 3,
    title: 'Kiến Thức Tập Luyện — Tập 3',
    description: 'Bí quyết duy trì động lực tập luyện và xây dựng lối sống lành mạnh mỗi ngày.',
    videoSrc: '/information_video/VIDE0 3/VIDEP 3.mp4',
    thumbnail: '/information_video/VIDE0 3/BÌA.png',
  },
];

const KnowledgePage = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="knowledge-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02514-HDR-Edit.jpg" alt="Knowledge" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>Kiến Thức Bổ Ích</h1>
          <p>Video chia sẻ kiến thức tập luyện và dinh dưỡng từ chuyên gia VIO</p>
        </div>
      </section>

      {/* Video Grid */}
      <section className="section knowledge-grid-section">
        <div className="container">
          <h2 className="section-title text-center">Video Kiến Thức</h2>
          <p className="section-subtitle text-center">
            Xem các video hướng dẫn chuyên sâu từ đội ngũ huấn luyện viên VIO FITNESS
          </p>

          <div className="knowledge-grid">
            {knowledgeVideos.map((video) => (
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
              Trình duyệt không hỗ trợ video.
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
