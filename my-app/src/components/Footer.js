import {SocialIcon} from "react-social-icons";
import React from "react";

function Footer() {
    return (
        <footer className="mt-10 border-t border-gray-200 bg-white">
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 py-8 sm:flex-row sm:justify-between">
                <p className="text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Chad Holst. All rights reserved.
                </p>
                <div className="flex gap-3">
                    <SocialIcon url="https://www.linkedin.com/in/chad-holst-31145b247/" style={{height: 36, width: 36}} />
                    <SocialIcon url="https://github.com/HolstCh" style={{height: 36, width: 36}} />
                    <SocialIcon url="mailto:holstch@outlook.com" style={{height: 36, width: 36}} />
                </div>
            </div>
        </footer>
    );
}

export default Footer;
