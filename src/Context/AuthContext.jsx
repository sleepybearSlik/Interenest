'use client'
import { createContext,useReducer, useEffect } from "react";
import {AuthReducer} from '../Context/AuthReducer'

const INITAL_STATE = {
  user: (() => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      // if userStr is not null, undefined, or the string "undefined"
      if (userStr && userStr !== 'undefined') {
        try {
          return JSON.parse(userStr);
        } catch (e) {
          console.error("Failed to parse user from localStorage", e);
          return null;
        }
      }
    }
    return null;
  })(),
  isFetching: false,
  error: null,
};

export const AuthContext = createContext(INITAL_STATE);
export const AuthContextProvider = ({children}) =>{
  
  const [state,dispatch] = useReducer(AuthReducer, INITAL_STATE);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(state.user));
    }
  }, [state.user]);

  return(
    <AuthContext.Provider value={{
      user: state.user,
      isFetching: state.isFetching,
      error: state.error,
      dispatch
    }}>
      {children}

    </AuthContext.Provider>
  )
}