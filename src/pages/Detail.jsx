import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const Detail = () => {
    const {id} = useParams()
    
    
    const [product, setProduct] = useState("");

    useEffect(()=>{
        const getProductDetail = async () => {
            try {
               const response =  await axios.get(`https://fakestoreapi.com/products/${id}`)
               setProduct(response.data)
               
            } catch (error) {
                console.log(error);
                
            }
        }

        getProductDetail()
    },[])
  return (
    <div className='container'>
      <img src={product.image} alt="" />
      <h4>{product.title}</h4>
      <p>{product.price}</p>
      <p>{product.category}</p>
      <p>{product.description}</p>
    </div>
  )
}

export default Detail