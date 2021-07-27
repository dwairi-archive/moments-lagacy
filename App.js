import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { enableScreens } from 'react-native-screens';
import { Provider } from 'react-redux';
import { applyMiddleware, combineReducers, createStore } from 'redux';
import NewsFeedStack from './navigation/NewsFeedStack';
import PostReducer from './store/reducers/PostReducer';
import ReduxThunk from 'redux-thunk';
import UserReducer from "./store/reducers/UserReducer";
import TokensReducer from "./store/reducers/TokensReducer";

enableScreens();

export default function App() {

  const rootReducer = combineReducers({
      posts: PostReducer,
      user: UserReducer,
      tokens: TokensReducer
  });

  const store = createStore(rootReducer, applyMiddleware(ReduxThunk));

  return (
    <Provider store={store}>
      <NavigationContainer theme={DefaultTheme}>
          <StatusBar style='auto'/>
          <NewsFeedStack />
      </NavigationContainer>
    </Provider>
  );
}

