import styled from "styled-components";

 const EazyButton = styled.button`
 

background-color: ${(props)=>(props.$primary ? "#5b21b6" : "#000000")};
color: white;
padding: 10px 20px;
border: none;
border-radius: 5px;
cursor: pointer;
display: block;
margin: 0 auto;

&:hover{
background-color: red};

&:focus{
   outline: 2px solid red
};
 `;


 export default EazyButton;