import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../features/auth/state/authSlice";
import visionBoardReducer from "../../features/vission_board/state/visionBoardSlice";
import stickyWallReducer from "../../features/sticky_wall/state/stickyWallSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    visionBoard: visionBoardReducer,
    stickyWall: stickyWallReducer,
  },
});

export default store;