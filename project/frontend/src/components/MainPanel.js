import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import Header from "./Header";
import LandingPage from './LandingPage';
import DescriptionText from './DescriptionText';
import DemoDetector from './DemoDetector';
import ArticlesPanel from './ArticlesPanel';
import APIPanel from "./APIPanel";
import SearchPanel from './SearchPanel';
import StatisticsPanel from "./StatisticsPanel"
import ConclusionText from "./ConclusionText"
import SignIn from './SignIn';
import Register from './Register';

function MainPanel() {
    return (
        <div className="main-content">
            <Header />
            <Routes>
                <Route path="*" element={
                        <LandingPage />
                    } 
                />

                <Route path="description" element={
                        <DescriptionText />
                    } 
                />
                
                <Route path="demo" element={
                        <PrivateRoute>
                            <DemoDetector />
                        </PrivateRoute>
                    } 
                />

                <Route path="articles" element={
                        <PrivateRoute>
                            <ArticlesPanel />
                        </PrivateRoute>
                    } 
                />

                <Route path="api" element={
                        <PrivateRoute>
                            <APIPanel />
                        </PrivateRoute>
                    } 
                />

                <Route path="search" element={
                        <PrivateRoute>
                            <SearchPanel />
                        </PrivateRoute>
                    } 
                />

                <Route path="statistics" element={
                        <PrivateRoute adminOnly={true}>
                            <StatisticsPanel />
                        </PrivateRoute>
                    } 
                />

                <Route path="conclusion" element={
                        <PrivateRoute>
                            <ConclusionText />
                        </PrivateRoute>
                    } 
                />

                <Route path="signin" element={
                        <SignIn/>
                    } 
                />

                <Route path="register" element={
                        <Register />
                    } 
                />
            </Routes>
        </div>
    );
}

export default MainPanel;
