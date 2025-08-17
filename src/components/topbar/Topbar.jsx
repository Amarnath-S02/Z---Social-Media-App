import React from "react";
import "./Topbar.css";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MessageIcon from "@mui/icons-material/Message";

const Topbar = () => {
  return (
    <div className="topbar-container">
      <div className="topbar-left">
        <span className="logo">Z</span>
      </div>

      <div className="topbar-center">
        <div className="search-bar">
          <SearchIcon className="searchIcon" />
          <input
            placeholder="Search for friend, post or video"
            type="text"
            className="searchInput"
          />
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-links">
          <span className="topbar-link">Home</span>
          <span className="topbar-link">Timeline</span>
        </div>

        <div className="topbar-icons">
          <div className="topbar-iconItem">
            <PersonIcon />
            <span className="topbar-iconBadge">1</span>
          </div>
          <div className="topbar-iconItem">
            <MessageIcon />
            <span className="topbar-iconBadge">2</span>
          </div>
          <div className="topbar-iconItem">
            <NotificationsIcon />
            <span className="topbar-iconBadge">1</span>
          </div>
        </div>

        <img src="/assets/person/1.jpeg" alt="" className="topbar-Img" />
      </div>
    </div>
  );
};

export default Topbar;
