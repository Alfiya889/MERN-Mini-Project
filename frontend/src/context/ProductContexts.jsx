import {
  createContext,
  useState,useEffect
} from "react";

import axios from "axios";



export const ProductsContext =
  createContext();

const ProductsProvider = ({ children }) => {

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const[categoryFilter,setCategoryFilter]=useState("All");
  const[sortOrder,setSortOrder]=useState("");

  

   // ADD PRODUCT
  const addProduct = async (product) => {

    try {

      const res = await axios.post(

        "http://localhost:5000/products",

        product

      );

      console.log(res.data);

      setProducts([
        ...products,
        res.data,
      ]);

      fetchProducts();
       } catch (error) {

      console.log(error);

    }
  };

  const fetchProducts=async()=>{
    try{
      const res=await axios.get(
        "http://localhost:5000/products",
        {
          params: {
            search: searchQuery,
            category: categoryFilter,
            sort: sortOrder,
          },
        }
      );
      setProducts(res.data);
    }
    catch(error){
      console.log(error)
    };
  
    
  };
  



  // const addProduct = (product) => {
  //   setProducts([...products, product]);
  // };

  return (
    <ProductsContext.Provider
      value={{
        products,
        addProduct,
        fetchProducts,

        searchQuery,
        setSearchQuery,

        categoryFilter,
        setCategoryFilter,

        sortOrder,
        setSortOrder,


      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsProvider;
