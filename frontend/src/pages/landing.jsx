import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
    <div className="landingPageContainer">
        <nav>
            <div className="navHeader">
                <h2>Apna Video Calling</h2>
            </div>
            <div className="navlist">
                <p>Join As Guest</p>
                <p>Register</p>
                <div role="button">
                    <p>Login</p>
                </div>
            </div>
        </nav>

        <div className="landingMainContainer">
            <div>
                <h1><span style={{color:"#fa900e"}}>Connect</span> with your Loved Once</h1>
                <p> Cover a distance by Apna Video Call</p>
                <div role="button">
                    <Link to={"/home"}>Get Started</Link>
                </div>
            </div>
            <div>
                <img src="./mobile.png" alt=""/>
            </div>
        </div>
    </div>
)
}