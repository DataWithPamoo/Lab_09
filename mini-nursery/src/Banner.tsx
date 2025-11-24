
import React from "react";

interface BannerProps {
  children: React.ReactNode;
}

const Banner: React.FC<BannerProps> = ({ children }) => {
  return (
    <div className="container mt-4 p-4 bg-light rounded shadow-sm">
      {children}
    </div>
  );
};

export default Banner;