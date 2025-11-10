import React from "react";
import styles from "./Header.module.css";

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className={styles.mainHeader}>
      <h1>{title}</h1>
    </header>
  );
};
