import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
// import "./Footer.css";
import styles from "./Footer.module.css";
import styled from "styled-components";
import EazyButton from "../EazyButton";


// const H1 = styled.h1`
// color: blue;
// text-align: center;
// `;

export default function Footer(){
  
    //  const isActive = Math.random()>0.5;
   return(
         <> 
{/* <H1>Demo of styled components</H1> */}
{/* <EazyButton>Submit</EazyButton> */}



      {/* <h1 className={`${styles["my-heading"]} ${ isActive ? styles["primary-color"] : styles["secondary-color"]}`}>Demo of Global CSS Scope from Home</h1> */}
    
        
       <footer className={styles.footer}>
        Built with
        <FontAwesomeIcon icon = {faHeart} className={styles["footer-icon"]}  aria-hidden ="true"/>
        by 
        <a href="https://www.amazon.in/" target="_blank" rel="noopener noreferrer">
            Yash(Full Stack Developer)
        </a>
    </footer>
        </>
   );
   
}