import React from "react";

interface FooterProps {
  year: number;
  company: string;
}

export const Footer: React.FC<FooterProps> = ({ year, company }) => {
  return (
    <footer>
      <p>
        © {year} {company}. All Rights Reserved.
      </p>
    </footer>
  );
};
