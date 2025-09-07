import styled from "styled-components";

export const HeroContainer = styled.div`
  width: 100%;
  height: 79vh;
  margin-top: 28px;
  display: flex;
  gap: 10px;


  @media (max-width: 1024px) and (min-width: 600px) {
    height: 70vh;
    gap: 6px;
  }
`;

export const HeroLeft = styled.div`
  width: 38%;
  height: 76vh;
  padding-left: 20px;
  padding-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .men {
    font-size: 30px;
    font-weight: 700;
    margin-bottom: 20px;
    font-family: 'Times New Roman', Times, serif;
  }

  .new {
    font-size: 40px;
    font-weight: 500;
    font-family: "arial black", sans-serif;
    margin-bottom: 34px;
  }

  .shop-btn {
    width: 120px;
    height: 40px;
    background-color: #717FE0;
    border: none;
    border-radius: 24px;
    font-size: 16px;
    font-weight: 600;
    color: white;
    cursor: pointer;
  }

  @media (max-width: 1024px) and (min-width: 600px) {
    width: 45%;
    height: 70vh;
    padding-left: 10px;
    padding-top: 30px;

    .men {
      font-size: 24px;
    }
    .new {
      font-size: 30px;
      margin-bottom: 20px;
    }
    .shop-btn {
      width: 100px;
      height: 36px;
      font-size: 14px;
    }
  }
`;

export const HeroRight = styled.div`
  width: 45%;
  height: 77vh;

  .model {
    height: 103%;
    width: 130%;
    object-fit: cover;
    overflow: hidden;
  }

  @media (max-width: 1024px) and (min-width: 600px) {
    width: 50%;
    height: 70vh;

    .model {
      width: 120%;
      height: 100%;
    }
  }
`;