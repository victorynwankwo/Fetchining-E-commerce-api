import styled from "styled-components";

export const HeaderContainer = styled.div`
  width: 100%;
  height: 80px;
  background-color: #FFFFFF;
  border-bottom: 1px solid gray;
  display: flex;
  gap: 10px;
  position: sticky;
  z-index: 1000;
  top: 0;

  @media (max-width: 1024px) and (min-width: 600px) {
    height: 70px;
    gap: 8px;
  }
`;

export const Headerleft = styled.div`
  width: 25%;
  height: 60px; 
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .text {
    color: #333333;
    font-size: 30px;
    font-weight: bold;
    margin-left: 20px;
  }

  .subtext {
    color: #404040;
    font-size: 27px;
  }

  /* Tablet */
  @media (max-width: 1024px) and (min-width: 600px) {
    width: 30%;
    .text {
      font-size: 24px;
    }
    .subtext {
      font-size: 20px;
    }
  }
`;

export const Headercenter = styled.ul`
  width: 50%;
  height: 60px;
  display: flex;
  align-items: center;
  list-style: none;
  gap: 10px;
  font-family: Poppins, sans-serif;

  li {
    color: gray;
  }

  li:hover {
    color: #6E7CE0;
    cursor: pointer;
  }

  /* Tablet */
  @media (max-width: 1024px) and (min-width: 600px) {
    width: 40%;
    gap: 8px;
    font-size: 14px;
  }
`;

export const Headerright = styled.div`
  width: 10%;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .font {
    color: black;
    font-size: 28px;
  }

  .font:hover {
    color: #6E7CE0;
    cursor: pointer;
  }


  @media (max-width: 1024px) and (min-width: 600px) {
    width: 20%;
    .font {
      font-size: 24px;
    }
  }
`;