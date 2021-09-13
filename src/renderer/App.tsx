import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
// import icon from '../../assets/icon.svg';
import './App.global.css';
import { Login, Corp }  from "components";

export default function App() {
  return (
    <Router basename="login">
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/Home" component={Corp} />
      </Switch>
    </Router>
  );
}
