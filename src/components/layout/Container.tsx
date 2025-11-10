import React from "react";
import styles from "./Container.module.css";

interface ContainerProps {
  children: React.ReactNode;
}
// Also className can be added for more customization

const Container: React.FC<ContainerProps> = ({ children }) => {
  return <div className={styles.mainContainer}>{children}</div>;
};

export default Container;
