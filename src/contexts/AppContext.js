'use client'

import {useState, useContext, createContext, useEffect} from 'react';

const AppContext = createContext();

export const AppContextProvider = ({children}) => {
    const [favorites, setFavorites] = useState([]);

    const addToFaves = (name, image, id, category) => {
        favorites.find(fave => fave.name === name && fave.category === category) ? 
            alert("Ya se añadió ese") 
            : 
            setFavorites([...favorites, {name, image, id, category}]);
    }

    const removeFromFaves = (name, image, id, category) => {
  setFavorites(favorites.filter(fave => fave.name !== name || fave.category !== category));
    };

    const favsNum = favorites.length;

        useEffect(() => {console.log(favorites)}, [favorites]);


    return(
        <AppContext.Provider 
        value={{favorites,removeFromFaves,addToFaves,favsNum}}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    const context = useContext(AppContext);
    if(!context){
        throw new Error('use AppContext must be used within a AppContextProvider');
    }
    return context;
}

export default AppContext;

