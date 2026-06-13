import styled from "styled-components";
export const Container=styled.div`max-width:700px;margin:auto;padding:20px;`;
export const Card=styled.div`background:${({theme})=>theme.card};padding:10px;margin:10px 0;display:flex;justify-content:space-between;`;
export const Texto=styled.span`text-decoration:${({concluida})=>concluida?'line-through':'none'};`;
export const Botao=styled.button`margin-left:5px;`;