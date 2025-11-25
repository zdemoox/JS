import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: number;
  name: string;
  email: string;
}

const initialState: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUserName: (state, action: PayloadAction<{ id: number; newName: string }>) => {
      const user = state.find(user => user.id === action.payload.id);
      if (user) {
        user.name = action.payload.newName;
      }
    },
  },
});

export const { updateUserName } = usersSlice.actions;
export default usersSlice.reducer;