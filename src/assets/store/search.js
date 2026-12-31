import { createSlice } from '@reduxjs/toolkit'
const searchSlice = createSlice({
    name: "search",
    initialState: {
        searchValue: ""
    },
    reducers: {
        setSearch: (state, action)=>{
            state.searchValue = action.payload
        }
    }
    
})
export const{ setSearch } = searchSlice.actions
export default searchSlice.reducer