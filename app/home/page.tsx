"use client"

import { useResponsive } from '../../hooks/useResponsive'; // Import hook vừa tạo

const Home = () => {
  // Lấy các biến boolean ra dùng
  const { isMobile, isDesktop, currentWidth } = useResponsive();
  console.log("Current width:", currentWidth);
  return (
    <div style={{ padding: '20px', background: '#f4f4f4', height : '100%' }}>
      <div className="logo">My Website</div>

      {/* LOGIC HIỂN THỊ DỰA TRÊN MÀN HÌNH */}
      
      {isDesktop && (
        <nav>
          {/* Menu dạng ngang cho PC */}
          <a href="/home">Trang chủ</a> | <a href="/about">Giới thiệu</a>
        </nav>
      )}

      {isMobile && (
        <button onClick={() => alert("Mở sidebar menu!")}>
          {/* Nút 3 gạch cho Mobile */}
          ☰ Menu
        </button>
      )}
      
      {/* Hiển thị thông số cho dev xem chơi */}
      <p style={{fontSize: '12px', color: 'gray'}}>
        Mode: {isMobile ? "Mobile" : isDesktop ? "Desktop" : "Tablet"}
      </p>
    </div>
  );
};

export default Home;