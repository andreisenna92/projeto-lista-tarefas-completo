import { createGlobalStyle } from "styled-components";
export default createGlobalStyle`
body{margin:0;font-family:Arial;background:${({theme})=>theme.background};color:${({theme})=>theme.text};}
`;