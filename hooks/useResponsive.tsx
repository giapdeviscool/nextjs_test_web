"use client";

import { useState, useEffect } from 'react';

// Định nghĩa các mốc kích thước (Breakpoints)
const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
};

export const useResponsive = () => {
  // State lưu kích thước màn hình hiện tại
  const [width, setWidth] = useState(1024);
  useEffect(() => {
    // Hàm cập nhật kích thước khi user kéo giãn trình duyệt
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    // Đăng ký sự kiện lắng nghe resize
    window.addEventListener('resize', handleResize);

    // Dọn dẹp sự kiện khi component bị hủy (Cleanup function)
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Trả về các cờ boolean tiện dụng
  return {
    isMobile: width < BREAKPOINTS.mobile,
    isTablet: width >= BREAKPOINTS.mobile && width < BREAKPOINTS.tablet,
    isDesktop: width >= BREAKPOINTS.tablet,
    currentWidth: width, // Trả về cả độ rộng cụ thể nếu cần
  };
};