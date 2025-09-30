import React, { useEffect, useRef, useState } from 'react';
import './TopNavBar.scss';

interface TopNavBarProps {
    className?: string;
}

interface DropdownItem {
    label: string;
    href: string;
}

interface MenuItem {
    label: string;
    href: string;
    hasDropdown?: boolean;
    dropdownItems?: DropdownItem[];
}

const TopNavBar: React.FC<TopNavBarProps> = ({ className = '' }) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    // Sử dụng các ref đã được tối ưu hóa
    const navRef = useRef<HTMLElement>(null);
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

    const menuItems: MenuItem[] = [
        {
            label: 'Cửa Hàng',
            href: '/',
            hasDropdown: true,
            dropdownItems: [
                { label: 'Tất cả sản phẩm', href: '/products' },
                { label: 'Nước hoa chiết', href: '/perfume-samples' },
                { label: 'Nước hoa nữ', href: '/women-perfume' },
                { label: 'Nước hoa nam', href: '/men-perfume' },
                { label: 'Nước hoa unisex', href: '/unisex-perfume' }
            ]
        },
        {
            label: 'Thương hiệu',
            href: '/brands',
            hasDropdown: true,
            dropdownItems: [
                { label: 'Dior', href: '/dior' },
                { label: 'Louis Vuitton', href: '/louis-vuitton' },
                { label: 'Gucci', href: '/gucci' },
                { label: 'Chanel', href: '/chanel' }
            ]
        },
        { label: 'Giới thiệu', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Liên hệ', href: '/contact' },
    ];


    const closeAllDropdowns = () => {
        setActiveDropdown(null);
    };

    const closeMobileMenu = () => {
        setIsMenuOpen(false);
        setActiveDropdown(null); // Đảm bảo dropdown trong mobile cũng đóng
    };

    const toggleDropdown = (label: string) => {
        setActiveDropdown(activeDropdown === label ? null : label);
    };

    // useEffect đã được cập nhật để xử lý "click outside"
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            // Nếu click nằm ngoài toàn bộ thanh nav, đóng mọi thứ
            if (navRef.current && !navRef.current.contains(target)) {
                closeAllDropdowns();
                closeMobileMenu();
                return;
            }

            // Xử lý đóng menu mobile khi click bên ngoài menu content
            // nhưng vẫn có thể nằm trong nav (ví dụ: click vào logo)
            // Đồng thời không đóng khi click vào chính nút mở menu
            if (
                isMenuOpen &&
                mobileMenuRef.current &&
                !mobileMenuRef.current.contains(target) &&
                mobileMenuButtonRef.current &&
                !mobileMenuButtonRef.current.contains(target)
            ) {
                closeMobileMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]); // Thêm isMenuOpen vào dependency array

    return (
        <>
            <div className="top-nav-banner">
                <div className="top-nav-banner__content">
                    <span className="top-nav-banner__text">
                        Miễn phí vận chuyển toàn quốc
                    </span>
                </div>

                <a href="#" className="top-nav-banner__logout">
                    Đăng xuất
                </a>
            </div>

            <nav className={`top-nav ${className}`} ref={navRef}>
                <div className="top-nav__container">
                    <div className="top-nav__content">

                        {/* Phần bên trái: Logo và Menu Items */}
                        <div className="top-nav__left">
                            <div className="top-nav__logo">
                                <span className="top-nav__logo-text">HUNG</span>
                            </div>

                            {/* Desktop Menu */}
                            <div className="top-nav__desktop-menu">
                                <div className="top-nav__menu-items">
                                    {menuItems.map((item) => (
                                        <div key={item.label} className="top-nav__menu-item">
                                            {item.hasDropdown ? (
                                                <div className="top-nav__dropdown-wrapper">
                                                    <button
                                                        onClick={() => toggleDropdown(item.label)}
                                                        className={`top-nav__dropdown-button ${activeDropdown === item.label ? 'top-nav__dropdown-button--active' : ''}`}
                                                    >
                                                        {item.label}
                                                        <svg
                                                            className={`top-nav__dropdown-icon ${activeDropdown === item.label ? 'top-nav__dropdown-icon--active' : ''}`}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                        </svg>
                                                    </button>

                                                    {/* Dropdown Menu */}
                                                    <div className={`top-nav__dropdown-menu ${activeDropdown === item.label ? 'top-nav__dropdown-menu--active' : ''}`}>
                                                        {item.dropdownItems?.map((dropdownItem) => (
                                                            <a
                                                                key={dropdownItem.label}
                                                                href={dropdownItem.href}
                                                                className="top-nav__dropdown-item"
                                                                onClick={closeAllDropdowns}
                                                            >
                                                                {dropdownItem.label}
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <a
                                                    href={item.href}
                                                    className="top-nav__menu-link"
                                                    onClick={closeAllDropdowns}
                                                >
                                                    {item.label}
                                                </a>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Phần bên phải: Các button */}
                        <div className="top-nav__right">
                            {/* Desktop Buttons */}
                            <div className="top-nav__desktop-buttons">
                                <button
                                    className="top-nav__button"
                                    aria-label="Tìm kiếm"
                                    onClick={closeAllDropdowns}
                                >
                                    <svg className="top-nav__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </button>

                                <button
                                    className="top-nav__button"
                                    aria-label="Tài khoản"
                                    onClick={closeAllDropdowns}
                                >
                                    <svg className="top-nav__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </button>

                                <button
                                    className="top-nav__button top-nav__cart-button"
                                    aria-label="Giỏ hàng"
                                    onClick={closeAllDropdowns}
                                >
                                    <svg className="top-nav__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    <span className="top-nav__cart-badge">0</span>
                                </button>
                            </div>

                            {/* Mobile Buttons */}
                            <div className="top-nav__mobile-buttons">
                                <div className="top-nav__mobile-action-buttons">
                                    <button
                                        className="top-nav__mobile-button"
                                        aria-label="Tìm kiếm"
                                        onClick={closeMobileMenu}
                                    >
                                        <svg className="top-nav__mobile-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </button>

                                    <button
                                        className="top-nav__mobile-button"
                                        aria-label="Tài khoản"
                                        onClick={closeMobileMenu}
                                    >
                                        <svg className="top-nav__mobile-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </button>

                                    <button
                                        className="top-nav__mobile-button top-nav__mobile-cart-button"
                                        aria-label="Giỏ hàng"
                                        onClick={closeMobileMenu}
                                    >
                                        <svg className="top-nav__mobile-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        <span className="top-nav__mobile-cart-badge">0</span>
                                    </button>
                                </div>

                                <button
                                    ref={mobileMenuButtonRef}
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="top-nav__mobile-menu-button"
                                    aria-label="Menu"
                                >
                                    <svg className="top-nav__mobile-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <div
                        className={`top-nav__mobile-menu ${isMenuOpen ? 'top-nav__mobile-menu--active' : ''}`}
                        ref={mobileMenuRef}
                    >
                        <div className="top-nav__mobile-menu-content">
                            {menuItems.map((item) => (
                                <div key={item.label} className="top-nav__mobile-menu-item">
                                    {item.hasDropdown ? (
                                        <div className="top-nav__mobile-dropdown">
                                            <button
                                                onClick={() => toggleDropdown(item.label)}
                                                className="top-nav__mobile-dropdown-button"
                                            >
                                                {item.label}
                                                <svg
                                                    className={`top-nav__mobile-dropdown-icon ${activeDropdown === item.label ? 'top-nav__mobile-dropdown-icon--active' : ''}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                            <div className={`top-nav__mobile-dropdown-content ${activeDropdown === item.label ? 'top-nav__mobile-dropdown-content--active' : ''}`}>
                                                {item.dropdownItems?.map((dropdownItem) => (
                                                    <a
                                                        key={dropdownItem.label}
                                                        href={dropdownItem.href}
                                                        className="top-nav__mobile-dropdown-item"
                                                        onClick={closeMobileMenu}
                                                    >
                                                        {dropdownItem.label}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <a
                                            href={item.href}
                                            className="top-nav__mobile-menu-link"
                                            onClick={closeMobileMenu}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </div>
                            ))}
                            <div className="top-nav__mobile-logout">
                                <a
                                    href="#"
                                    className="top-nav__mobile-logout-link"
                                    onClick={closeMobileMenu}
                                >
                                    Đăng xuất
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default TopNavBar;