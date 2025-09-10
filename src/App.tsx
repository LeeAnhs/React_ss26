import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ProductDetail from './component/Ex01_ProductDetail';
import Student from './component/Ex02_Student';
import Student03 from './component/Ex03+04_Student';
import Login from './component/Ex05+06_Login';
import PrivateRoute from './component/Ex05+06_PrivateRoute';
import Account from './component/Ex05+06_Account';

import Teams from './component/Ex07_Teams';
import TeamIndex from './component/Ex07_TeamIndex';
import Team from './component/Ex07_Team';
import LazyLoadComp from './component/Ex08__LazyLoadComp';




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/student/:name" element={<Student />} />
        <Route path="/student03" element={<Student03 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<PrivateRoute />}> 
          <Route path="" element={<Account />} />
        </Route>
        <Route path="/teams" element={<Teams />}>
          <Route index element={<TeamIndex />} />
          <Route path=":teamId" element={<Team />} />
        </Route>
  <Route path="/lazy" element={<LazyLoadComp />} />
  <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App
