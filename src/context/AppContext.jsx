import { createContext } from "react";
import { baseUrl } from "../baseUrl";
import { useState } from "react";

export const AppContext=createContext();   // 1 - creation 

export default function AppContextProvider({children}){    
    //data that needs to be sent to children
    const [loading,setLoading] = useState(false);
    const[posts,setPosts]=useState([]);
    const [page,setPage]=useState(1);
    const[totalPages,setTotalPages]= useState(null);

    //data filling 
    async function fetchBlogPosts(page=1,tag=null,category){
        setLoading(true);
        let url = `${baseUrl}?page=${page}`; 
        // if(tag) url+=`&tag=${tag}`;
        // if(category) url+=`&category=${category}`;
        try{
            const result = await fetch(url);
            const data= await result.json();
            setPage(data.page);
            setPosts(data.posts);
            setTotalPages(data.totalPages);
        }
        catch(error){
            console.log("error in fetching data");
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        setLoading(false);
    };

    function handlePageChange(page){
        setPage(page);
        fetchBlogPosts(page);
    }


    //value - data that needs to be sent to children
    const value={
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange
    };

    //returning AppContextProvider 
    //children ko {value} value provide kr di h jo ki AppContext context me exist krti thi
    return <AppContext.Provider value={value}>      
        {children}
    </AppContext.Provider>                 // 2 - provide
}

