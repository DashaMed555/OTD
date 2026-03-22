import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import Header from "./Header";
import IntroText from "./IntroText";
import DescriptionText from "./DescriptionText";
import PostsText from './PostsText';
import ImagePanel from './ImagePanel';
import APIPanel from './APIPanel';
import StatisticsPanel from "./StatisticsPanel"
import ConclusionText from "./ConclusionText";
import SignIn from './SignIn';
import Register from './Register';

function MainPanel() {
    return (
        <div className="main-content">
            <Header />
            <Routes>
                <Route path="*" element={
                        <PrivateRoute>
                            <IntroText />
                        </PrivateRoute>
                    } 
                />

                <Route path="introduction" element={
                        <PrivateRoute>
                            <IntroText />
                        </PrivateRoute>
                    } 
                />

                <Route path="description" element={
                        <PrivateRoute>
                            <DescriptionText />
                        </PrivateRoute>
                    } 
                />

                <Route path="posts" element={
                        <PrivateRoute>
                            <PostsText />
                        </PrivateRoute>
                    } 
                />

                <Route path="image" element={
                        <PrivateRoute>
                            <ImagePanel />
                        </PrivateRoute>
                    } 
                />

                <Route path="api" element={
                        <PrivateRoute>
                            <APIPanel />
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
