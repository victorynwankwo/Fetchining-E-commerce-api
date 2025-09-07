import styled from "styled-components";

export const ProductCon = styled.div`
  width: 100%;
  margin: 20px;
  background-color: #d0d5d9;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  height: 1600px;

  .product-item {
    background-color: white;
    width: 23%;
    height: 300px;
    margin-bottom: 20px;
    padding: 15px;
    border-radius: 8px;
    text-align: center;

    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .product-image {
    width: 150px;
    height: 150px;
    object-fit: cover;
    margin-bottom: 10px;
  }

  .product-title {
    font-size: 16px;
    margin: 10px 0 5px;
    color: #333;
    flex-grow: 1;
  }

  .product-price {
    font-size: 14px;
    color: green;
    margin-bottom: 10px;
  }

  .add-to-cart-btn {
    padding: 8px 12px;
    background-color: #28a745;
    border: none;
    color: white;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.3s ease;
  }

  .add-to-cart-btn:hover {
    background-color: #218838;
  }


  @media (max-width: 600px) {
    .product-item {
      width: 100%; 
    }


    justify-content: center;
  }

  @media (min-width: 1025px) {
    
    .product-item {
      width: 23%; 
    }

    height: 1600px;
    justify-content: space-between;
  }
`;