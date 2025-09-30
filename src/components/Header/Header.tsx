import React from 'react';
import './Header.scss';

const Header: React.FC = () => {
    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    return (
        <div className="header-video">
            {/* Video Background */}
            <video
                autoPlay
                muted
                loop
                className="header-video__background"
            >
                <source src="https://res.cloudinary.com/dqv9sna9b/video/upload/v1759205791/7815751-hd_1920_1080_25fps_fjksgy.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="header-video__overlay"></div>

            {/* Nội dung chữ */}
            <div className="header-video__content">
                <h1 className="header-video__title">
                    Shop Perfume
                </h1>

                <p className="header-video__subtitle">
                    Cửa hàng nước hoa uy tín hàng đầu Việt Nam
                </p>

                <button className="header-video__cta-button">
                    Xem ngay
                </button>

                {/* Nút scroll down */}
                <button
                    onClick={scrollToContent}
                    className="header-video__scroll-button"
                >
                    <svg className="header-video__scroll-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </button>
            </div>

            {/* Gradient bottom */}
            <div className="header-video__gradient"></div>
        </div>
    );
}

export default Header

