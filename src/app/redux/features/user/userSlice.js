import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {
  person: null,
  users: [],
   error: null,
   
};

export const getUser = createAsyncThunk("getUser", async () => {
  try {
    let { data } = await axios.get(
      "https://6918bfa421a963594871144f.mockapi.io/person"
    );
    return data;
  } catch (error) {
    console.log(error);
  }
});

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    getCheckLogin: (state, action) => {
      let userfind =state.users.find(
        (item) =>
           item.email == action.payload.email && item.password ==action.payload.password
      );
       console.log(userfind,"userFind");


       if (userfind) {
        // let user = JSON.parse(localStorage.getItem("user")) || {};
        // if (user) {
        //   user = userfind;
          localStorage.setItem("user", JSON.stringify(userfind));
          console.log(userfind);
            state.error = null;
        
        window.location.href = "/";
         }  else {
   state.error = "Email or password is incorrect!  Please enter a valid email or password. ✅" 
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUser.fulfilled, (state, action) => {
     state.users = action.payload;
    });
  },
});

export const {getCheckLogin } = userSlice.actions;

export default userSlice.reducer;
